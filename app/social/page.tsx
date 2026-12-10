/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Wordmark } from "@/components/Logo";
import { Voxel, sprites } from "@/components/Voxel";
import { site, timeline } from "@/lib/content";

/**
 * Social posters, 1080 x 1350 (4:5, Instagram and LinkedIn feed size).
 * Each renders at its exact pixel size and is exported to PNG in /assets/social
 * with a headless browser (see assets/README.md).
 *   /social?asset=register   Main Buildathon poster: register now
 *   /social?asset=sponsors   Call for sponsors
 *   /social?asset=partners   Call for community partners
 *   /social?asset=c1 … c6    Carousel: cover, about, why, perks, timeline, register
 */
export const metadata: Metadata = { title: "Social posters", robots: { index: false, follow: false } };

type S = keyof typeof sprites;
const KEYS = "ROYGBPVbg";

function rnd(n: number) {
  const s = Math.sin(n * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}

/** A cluster of toy bricks, densest in one corner. Fixed pattern per seed. */
function cluster(cols: number, rows: number, seed: number, corner: "tl" | "tr" | "bl" | "br", keys = KEYS) {
  const out: string[] = [];
  for (let y = 0; y < rows; y++) {
    let row = "";
    for (let x = 0; x < cols; x++) {
      const fx = corner === "tl" || corner === "bl" ? x / cols : 1 - x / cols;
      const fy = corner === "tl" || corner === "tr" ? y / rows : 1 - y / rows;
      const near = 1 - Math.min(1, Math.hypot(fx, fy) / 1.05);
      const r = rnd(seed * 97 + y * 31 + x * 7 + 1);
      row += r < near * 0.95 ? keys[Math.floor(rnd(seed + x * 13 + y * 5) * keys.length)] : ".";
    }
    out.push(row);
  }
  return out;
}

/** Block digits for the giant "2026". */
const DIGITS: Record<string, string[]> = {
  "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
  "6": ["..##.", ".#...", "#....", "####.", "#...#", "#...#", ".###."],
};
function blockWord(text: string, seed: number, keys = KEYS) {
  const rows: string[] = Array(7).fill("");
  [...text].forEach((ch, i) => {
    DIGITS[ch].forEach((line, y) => {
      rows[y] += [...line].map((c, x) => (c === "#" ? keys[Math.floor(rnd(seed + i * 53 + y * 11 + x * 3) * keys.length)] : ".")).join("");
      if (i < text.length - 1) rows[y] += ".";
    });
  });
  return rows;
}

const Bricks = ({ sprite, className }: { sprite: string[]; className: string }) => (
  <div className={`so-bricks ${className}`} aria-hidden>
    <Voxel sprite={sprite} />
  </div>
);

/** Footer: Studio1 logo and a link chip. */
const Foot = ({ link = "studio1hq.com", right }: { link?: string; right?: ReactNode }) => (
  <div className="so-foot">
    <img src="/studio1-logo.svg" alt="Studio1" className="so-foot-logo" />
    <span className="so-chip">{link}</span>
    {right}
  </div>
);

const Tag = ({ children }: { children: ReactNode }) => <span className="so-tag">{children}</span>;

const Page = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`so ${className}`}>
    <div className="so-grid" aria-hidden />
    {children}
  </div>
);

/** Carousel page number, top right. */
const Count = ({ n }: { n: number }) => <span className="so-count">{String(n).padStart(2, "0")} / 06</span>;


/* ---------- Single posters: pixel people, stickers and a QR slot ---------- */

/** Empty slot for a QR code, with corner marks. Paste the QR over it. */
const QrSlot = ({ label }: { label: string }) => (
  <div className="sp-qr">
    <div className="sp-qr-box" aria-label="QR code goes here">
      <i /><i /><i /><i />
    </div>
    <span>{label}</span>
  </div>
);



/* ---------- Call posters: black-and-white pixel portraits in a call grid ---------- */

type Hair = "short" | "long" | "bun" | "curly" | "bald" | "cap";
/** A 16 x 16 line-art pixel portrait: K = ink, W = white. */
function portrait(hair: Hair, darkShirt: boolean, shades = false) {
  const g: string[][] = Array.from({ length: 16 }, () => Array(16).fill("."));
  const inHead = (x: number, y: number) => x >= 4 && x <= 11 && y >= 3 && y <= 11 && !((x === 4 || x === 11) && (y === 3 || y === 11));
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16; x++) {
      if (!inHead(x, y)) continue;
      const edge = !inHead(x - 1, y) || !inHead(x + 1, y) || !inHead(x, y - 1) || !inHead(x, y + 1);
      g[y][x] = edge ? "K" : "W";
    }
  const set = (x: number, y: number, c = "K") => (g[y][x] = c);
  // face
  if (shades) for (let x = 5; x <= 10; x++) set(x, 7);
  else (set(6, 7), set(9, 7));
  set(7, 9), set(8, 9), set(6, 8, g[8][6]), set(9, 8, g[8][9]);
  // hair
  const fillRow = (y: number, a: number, b: number) => { for (let x = a; x <= b; x++) set(x, y); };
  if (hair === "short") (fillRow(2, 5, 10), fillRow(3, 4, 11), fillRow(4, 4, 11), set(4, 5), set(11, 5));
  if (hair === "long") { fillRow(2, 5, 10); fillRow(3, 4, 11); fillRow(4, 4, 11); for (let y = 4; y <= 12; y++) (set(3, y), set(12, y), set(4, y), set(11, y)); }
  if (hair === "bun") (fillRow(0, 7, 8), fillRow(1, 6, 9), fillRow(2, 5, 10), fillRow(3, 4, 11), set(4, 4), set(11, 4));
  if (hair === "curly") (fillRow(1, 4, 11), fillRow(2, 3, 12), fillRow(3, 3, 12), fillRow(4, 3, 12), set(3, 5), set(12, 5), set(3, 6), set(12, 6), set(5, 0), set(8, 0), set(10, 0));
  if (hair === "cap") (fillRow(2, 5, 10), fillRow(3, 4, 13), fillRow(4, 4, 13));
  // neck and shoulders
  set(7, 12), set(8, 12);
  for (let y = 13; y < 16; y++)
    for (let x = 2; x <= 13; x++) {
      const w = y === 13 ? x >= 4 && x <= 11 : true;
      if (!w) continue;
      const edge = y === 13 || x === 2 || x === 13 || (y === 14 && (x === 3 || x === 12));
      g[y][x] = darkShirt || edge ? "K" : "W";
    }
  return g.map((r) => r.join(""));
}

/** Flat pixel art (no 3D), crisp edges. */
const Pix = ({ rows }: { rows: string[] }) => (
  <svg viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges" aria-hidden>
    {rows.flatMap((r, y) =>
      [...r].map((c, x) => (c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={c === "K" ? "#0f0f0f" : "#fff"} />)),
    )}
  </svg>
);

const CROWD = [
  portrait("short", false, true), portrait("bun", false), portrait("short", true), portrait("long", false),
  portrait("curly", true), portrait("long", false), portrait("bald", false, true), portrait("cap", true),
  portrait("long", true), portrait("short", false), portrait("bun", true), portrait("curly", false),
];

const TILE = 190;

/** The call-poster template: grid, big word with two stickers, then centred details and a QR slot. */
function CallPoster({ tiles, word, tone, s1, s2, title, sub, meta, qr }: { tiles: ReactNode[]; word: string; tone: "blue" | "orange"; s1: string; s2: string; title: string; sub: string; meta: [string, string]; qr: string }) {
  // Size the word to fit the poster, and centre it on the line between the first two rows.
  const size = Math.min(176, Math.floor(900 / (word.length * 0.7)));
  const wordStyle = { fontSize: size, top: TILE + 3 - size * 0.52 } as const;
  return (
    <div className={`so cp cp-${tone}`}>
      <div className="cp-glow" aria-hidden />
      <div className="cp-call">
        <div className="cp-grid">
          {tiles.map((t, i) => (
            <div key={i} className="cp-tile">
              {t}
            </div>
          ))}
        </div>
        <span className="cp-sticker cp-s1" style={{ top: TILE + 3 - size * 0.52 - 58 }}>
          {s1}
        </span>
        <span className="cp-word cp-word-back" style={wordStyle} aria-hidden>
          {word}
        </span>
        <span className="cp-word" style={wordStyle}>
          {word}
        </span>
        <span className="cp-sticker cp-s2" style={{ top: TILE + 3 + size * 0.48 + 4 }}>
          {s2}
        </span>
      </div>
      <p className="cp-title">{title}</p>
      <p className="cp-sub">- {sub} -</p>
      <img src="/studio1-logo.svg" alt="Studio1" className="cp-logo" />
      <p className="cp-meta">
        <b>{meta[0]}</b>
        <i aria-hidden />
        <b>{meta[1]}</b>
      </p>
      <QrSlot label={qr} />
    </div>
  );
}

/** Luma event cover, 1080 x 1080: the call grid, one word, two stickers, the dates. */
function LumaCover() {
  const people = CROWD;
  const size = 156;
  const line = 168 + 3; // the rule between the first two rows of portraits
  const wordStyle = { fontSize: size, top: line - size * 0.52 } as const;
  return (
    <div className="so cp cp-blue lu">
      <div className="cp-glow" aria-hidden />
      <div className="cp-call lu-call">
        <div className="cp-grid lu-grid">
          {people.map((rows, i) => (
            <div key={i} className="cp-tile lu-tile">
              <Pix rows={rows} />
            </div>
          ))}
        </div>
        <span className="cp-sticker lu-s1" style={{ top: line - size * 0.52 - 52 }}>
          2026
        </span>
        <span className="cp-word cp-word-back" style={wordStyle} aria-hidden>
          BUILDATHON
        </span>
        <span className="cp-word" style={wordStyle}>
          BUILDATHON
        </span>
        <span className="cp-sticker lu-s2" style={{ top: line + size * 0.48 + 2 }}>
          BY STUDIO1
        </span>
      </div>
      <div className="lu-body">
        <p className="lu-title">Build in the open. Ship something real.</p>
        <p className="cp-meta lu-meta">
          <b>12 – 26 Dec 2026</b>
          <i aria-hidden />
          <b>Hybrid</b>
          <i aria-hidden />
          <b>Free</b>
        </p>
        <img src="/studio1-logo.svg" alt="Studio1" className="lu-logo" />
      </div>
    </div>
  );
}

export default async function Social({ searchParams }: { searchParams: Promise<{ asset?: string }> }) {
  const { asset = "register" } = await searchParams;

  if (asset === "luma") return <LumaCover />;

  if (asset === "partners") {
    return (
      <CallPoster
        tiles={CROWD.map((rows, i) => <Pix key={i} rows={rows} />)}
        word="COMMUNITY"
        tone="blue"
        s1="CALL FOR"
        s2="PARTNERS"
        title="Buildathon 2026"
        sub="Bring your community to the build"
        meta={["12 – 26 Dec 2026", "Hybrid"]}
        qr="Scan to apply"
      />
    );
  }

  if (asset === "sponsors") {
    const logo = (src: string, alt: string) => <img src={src} alt={alt} className="cp-brand" />;
    const empty = <span className="cp-empty">YOUR LOGO</span>;
    return (
      <CallPoster
        tiles={[
          logo("/sponsors/geniffy.png", "Geniffy"), empty, logo("/sponsors/taku.svg", "Taku"), empty,
          empty, empty, empty, empty,
          empty, empty, empty, empty,
        ]}
        word="SPONSORS"
        tone="orange"
        s1="CALL FOR"
        s2="2026"
        title="Back the people who build"
        sub="Reach developers shipping open source"
        meta={["Buildathon 2026", "12 – 26 Dec"]}
        qr="Scan to sponsor"
      />
    );
  }

  // ---------- Carousel: six slides, everything centred ----------

  if (asset === "c1") {
    return (
      <Page className="so-cover so-c">
        <Bricks sprite={cluster(12, 10, 21, "tl")} className="so-tl so-blur" />
        <Bricks sprite={cluster(10, 8, 22, "tr")} className="so-tr so-blur" />
        <div className="so-head so-c-cover">
          <p className="so-kicker">Everything you need to know about</p>
          <Wordmark />
          <Tag>{site.dateLine}</Tag>
        </div>
        <Bricks sprite={blockWord("2026", 7)} className="so-year" />
      </Page>
    );
  }

  if (asset === "c2") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(9, 7, 31, "tr")} className="so-tr" />
        <div className="so-stack">
          <p className="so-q">
            So, what is <mark>Buildathon</mark>?
          </p>
          <p className="so-big">
            A <em>free, hybrid hackathon</em> by <b>Studio1</b>, running <em>12 to 26 December 2026</em>.
          </p>
          <ol className="so-steps">
            <li>
              <span>01</span>Hack online for one week
            </li>
            <li>
              <span>02</span>Submit an open-source project
            </li>
            <li>
              <span>03</span>Shortlisted teams build and demo live
            </li>
          </ol>
          <p className="so-small">Teams of two. Students, professionals and hobbyists welcome.</p>
        </div>
        <Foot right={<Count n={2} />} />
      </Page>
    );
  }

  if (asset === "c3") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(10, 8, 41, "tl")} className="so-tl so-blur" />
        <div className="so-stack">
          <h2 className="so-h2">Why take part</h2>
          <ul className="so-why">
            <li>
              <Voxel sprite={sprites.rocket} className="so-ico" />
              <b>Ship something real</b>
              <span>Go from idea to working project in one week</span>
            </li>
            <li>
              <Voxel sprite={sprites.heart} className="so-ico" />
              <b>Build in the open</b>
              <span>An open-source project for your portfolio</span>
            </li>
            <li>
              <Voxel sprite={sprites.star} className="so-ico" />
              <b>Get noticed</b>
              <span>Demo to judges, mentors and the Studio1 team</span>
            </li>
            <li>
              <Voxel sprite={sprites.team} className="so-ico" />
              <b>Meet builders</b>
              <span>Team up and grow with the community</span>
            </li>
          </ul>
        </div>
        <Foot right={<Count n={3} />} />
      </Page>
    );
  }

  if (asset === "c4") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(12, 8, 51, "tr")} className="so-tr" />
        <div className="so-stack">
          <h2 className="so-h2">Perks</h2>
          <div className="so-pool">
            <Voxel sprite={sprites.coins} className="so-ico-lg" />
            <b>₹20,000+</b>
            <span>Prize pool for the winner, 1st and 2nd runner-up</span>
          </div>
          <ul className="so-perks">
            <li>
              <Voxel sprite={sprites.team} className="so-ico" />
              <b>Career opportunities</b>
              <span>Studio1 is hiring</span>
            </li>
            <li>
              <Voxel sprite={sprites.shirt} className="so-ico" />
              <b>Goodies & swag</b>
              <span>For every finalist</span>
            </li>
            <li>
              <Voxel sprite={sprites.medal} className="so-ico" />
              <b>Mementos</b>
              <span>For the top three teams</span>
            </li>
            <li>
              <Voxel sprite={sprites.pizza} className="so-ico" />
              <b>Meals</b>
              <span>All through the final day</span>
            </li>
          </ul>
        </div>
        <Foot right={<Count n={4} />} />
      </Page>
    );
  }

  if (asset === "c5") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(10, 7, 61, "tl")} className="so-tl so-blur" />
        <div className="so-stack">
          <h2 className="so-h2">Timeline</h2>
          <ol className="so-time">
            {timeline.map((t) => (
              <li key={t.title}>
                <Voxel sprite={sprites[t.icon as S]} className="so-ico-sm" />
                <span className="so-date">{t.date}</span>
                <b>{t.title}</b>
              </li>
            ))}
          </ol>
          <p className="so-note">{site.provisional}</p>
        </div>
        <Foot right={<Count n={5} />} />
      </Page>
    );
  }

  if (asset === "c6") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(12, 9, 71, "tr")} className="so-tr" />
        <div className="so-stack">
          <h2 className="so-h2">Register now</h2>
          <ul className="so-links">
            <li>
              <span className="so-lk">Register</span>
              <b>{site.registerUrl.replace("https://", "")}</b>
            </li>
            <li>
              <span className="so-lk">Discord</span>
              <b>{site.discordUrl.replace("https://", "")}</b>
            </li>
            <li>
              <span className="so-lk">Studio1</span>
              <b>{site.studioUrl.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</b>
            </li>
          </ul>
          <span className="so-btn">Register free · Deadline {site.registrationDeadline}</span>
        </div>
        <Foot right={<Count n={6} />} />
      </Page>
    );
  }

  // Main poster: registrations open.
  return (
    <CallPoster
      tiles={[...CROWD.slice(4), ...CROWD.slice(0, 4)].map((rows, i) => <Pix key={i} rows={rows} />)}
      word="BUILDATHON"
      tone="blue"
      s1="REGISTRATIONS"
      s2="OPEN"
      title="Hack online. Build live."
      sub="Teams of two · Free · ₹20K+ in prizes"
      meta={["12 – 26 Dec 2026", `Register by ${site.registrationDeadline}`]}
      qr="Scan to register"
    />
  );
}

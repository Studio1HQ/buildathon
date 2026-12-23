import type { Metadata } from "next";
import Link from "next/link";
import { PartyPoppers } from "@/components/PartyPoppers";
import "./leaderboard.css";
import { Nav, Reveal } from "@/components/Interactive";
import { Footer } from "@/components/Site";
import { nav, site } from "@/lib/content";
import { leaderboard, type LeaderboardTeam } from "@/lib/leaderboard";

export const metadata: Metadata = {
  title: "Leaderboard",
  description: "Buildathon 2026 by Studio1 leaderboard: the top 30 teams of the online round, scored out of 100.",
  alternates: { canonical: "/leaderboard" },
  openGraph: { url: "/leaderboard", title: "Leaderboard | Buildathon 2026 by Studio1" },
  // Kept out of search results until the real results are in.
  robots: leaderboard.published ? undefined : { index: false, follow: true },
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("") || "?";

/**
 * A laurel wreath under the podium numbers: two branches that rise from a shared base and curve outward,
 * each carrying pairs of pointed leaves that get smaller towards the tip.
 */
const LEAF = "M0 0C2.8-2.5 7.4-2.7 10.5 0C7.4 2.7 2.8 2.5 0 0Z";
const R = 42; // the branch is an arc of a circle centred above the wreath
const CX = 42;
const CY = -12;
const BRANCH = Array.from({ length: 7 }, (_, i) => {
  const deg = 96 + i * 9.5;
  const t = (deg * Math.PI) / 180;
  const tangent = deg + 90; // direction of growth, out along the branch
  return { x: CX + R * Math.cos(t), y: CY + R * Math.sin(t), tangent, s: 1.15 - i * 0.07 };
});
const TIP = BRANCH[BRANCH.length - 1];

function Laurel() {
  const side = (
    <>
      <path d={`M${CX} ${CY + R}A${R} ${R} 0 0 1 ${TIP.x.toFixed(2)} ${TIP.y.toFixed(2)}`} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      {BRANCH.map((l, i) => (
        <g key={i} transform={`translate(${l.x.toFixed(2)} ${l.y.toFixed(2)})`}>
          <path d={LEAF} transform={`rotate(${l.tangent - 38}) scale(${l.s})`} />
          <path d={LEAF} transform={`rotate(${l.tangent + 38}) scale(${l.s})`} />
        </g>
      ))}
      <path d={LEAF} transform={`translate(${TIP.x.toFixed(2)} ${TIP.y.toFixed(2)}) rotate(${TIP.tangent}) scale(0.85)`} />
    </>
  );
  return (
    <svg viewBox="0 0 84 34" className="lb-laurel" aria-hidden>
      {side}
      <g transform="matrix(-1 0 0 1 84 0)">{side}</g>
    </svg>
  );
}

const ARROW = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 11 11 5M6 5h5v5" />
  </svg>
);

/** "Visit website", or "View repo" when the team has no live site; a muted placeholder when it has neither. */
function Visit({ url, repo }: { url?: string; repo?: string }) {
  const href = url ?? repo;
  return href ? (
    <a className="lb-visit" href={href} target="_blank" rel="noopener noreferrer">
      <span className="lb-visit-txt">{url ? "Visit website" : "View repo"}</span> {ARROW}
    </a>
  ) : (
    <span className="lb-visit is-off" aria-label="Website coming soon">
      <span className="lb-visit-txt">Visit website</span> {ARROW}
    </span>
  );
}

function Points({ value }: { value: number | null }) {
  return (
    <span className="lb-pts">
      {value === null ? <b className={leaderboard.published ? "lb-ns" : "lb-tba"}>{leaderboard.published ? "Not scored" : "TBA"}</b> : <b>{value}</b>}
      {(value !== null || !leaderboard.published) && <small>/100</small>}
    </span>
  );
}

function Step({ t, rank }: { t: LeaderboardTeam; rank: 1 | 2 | 3 }) {
  return (
    <div className={`lb-step lb-step-${rank}`}>
      <div className="lb-person">
        <span className="lb-ava">
          <i className="lb-ava-dot" aria-hidden />
          {initials(t.team)}
        </span>
        <h3 className="lb-name">{t.team}</h3>
        <p className="lb-proj">{t.project}</p>
        <Points value={t.score} />
        <Visit url={t.url} repo={t.repo} />
      </div>
      <div className="lb-block">
        <span className="lb-stars" aria-hidden>
          <i>★</i>
          <i>★</i>
          <i>★</i>
        </span>
        <span className="lb-num">{rank}</span>
        <Laurel />
      </div>
    </div>
  );
}

export default function Leaderboard() {
  const { teams, published, announced, updated } = leaderboard;
  const [first, second, third] = teams;
  const rest = teams.slice(3, 30);

  return (
    <>
      {/* Until results go live, send visitors back to the homepage. */}
      <script
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: `if(Date.now()<Date.parse(${JSON.stringify(site.resultsAt)}))location.replace("/");` }}
      />
      <Reveal />
      <Nav links={nav} cta={site.primaryCta} />

      <main className="lb-page">
        <header className="lb-header">
          <h1 className="page-title">
            Lea<span className="px-letter">d</span>erboard
          </h1>
          <p className="lb-intro">
            <mark className="lb-hl">Buildathon 2026 · Top 30 teams, scored out of 100</mark>
          </p>
        </header>

        <section className="lb-stage" aria-label="Top 3">
          {second && <Step t={second} rank={2} />}
          {first && <Step t={first} rank={1} />}
          {third && <Step t={third} rank={3} />}
        </section>

        <ol className="lb-list" start={4} aria-label="Ranks 4 to 30">
          {rest.map((t, i) => (
            <li key={i} className="lb-row">
              <span className="lb-rank">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V17h3v3H8v-3h3v-2.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3Zm-1 4v1a2 2 0 0 0 1.4 1.9A7 7 0 0 1 7 8V7H6Zm12 0v1a7 7 0 0 1-.4 1.9A2 2 0 0 0 19 8V7h-1Z" />
                </svg>
                {i + 4}
              </span>
              <span className="lb-ava lb-ava-sm" aria-hidden>
                {initials(t.team)}
              </span>
              <span className="lb-who">
                <b>{t.team}</b>
                <small>{t.project}</small>
              </span>
              <Visit url={t.url} repo={t.repo} />
              <Points value={t.score} />
            </li>
          ))}
        </ol>

        <p className="lb-updated">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5" />
          </svg>
          <span>
            Leaderboard updated <time>{updated}</time>
            {!published && <span className="lb-when"><i className="lb-sep"> · </i>Results on {announced}</span>}
          </span>
        </p>

        {published && (
          <p className="lb-rsvp">
            <b>Shortlisted teams: please check your email and confirm your RSVP.</b>
            If a team does not confirm, its place will be given to another team.
          </p>
        )}

        {!published && (
          <p className="lb-note">
            Placeholder rankings until judging ends. <Link href="/rulebook#judging">How judging works</Link>
          </p>
        )}
      </main>

      <Footer />
      <PartyPoppers />
    </>
  );
}

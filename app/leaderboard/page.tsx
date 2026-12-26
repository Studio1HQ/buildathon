import type { Metadata } from "next";
import { Anton } from "next/font/google";
import { PartyPoppers } from "@/components/PartyPoppers";
import "./leaderboard.css";
import { Nav, Reveal } from "@/components/Interactive";
import { Footer } from "@/components/Site";
import { nav, site } from "@/lib/content";
import { Leaves } from "@/components/Leaves";
import { Px } from "@/components/Logo";
import { ShareButton } from "./ShareButton";
import { awards, finalResults, teamEntry, type Person, type Winner } from "@/lib/finalResults";
import { leaderboard } from "@/lib/leaderboard";

// The ID card's lettering for names and teams.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });

export const metadata: Metadata = {
  title: "Final results",
  description: "Final results of Buildathon 2026 by Studio1: the winning teams, best tracks, best feedback and the top 30 of the online round.",
  alternates: { canonical: "/leaderboard" },
  openGraph: { url: "/leaderboard", title: "Final results | Buildathon 2026 by Studio1" },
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

/** The winners' photos, one per member, or a quiet placeholder until there are any. */
function Photo({ people = [] }: { people?: Person[] }) {
  return (
    <span className={`fr-photo${people.length ? "" : " is-empty"}${people.length > 1 ? " is-duo" : ""}`}>
      {/* Behind the picture: contour lines and the Buildathon by Studio1 logo */}
      <span className="fr-photo-lines" aria-hidden />
      <span className="fr-photo-logo" aria-hidden>
        <b>Bui<Px>l</Px>dat<Px>h</Px>on</b>
        <span>
          by
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/studio1-logo.svg" alt="" />
        </span>
      </span>
      {(people.length ? people : [{ name: "", photo: "/winners/placeholder.webp" }]).map((m) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={m.photo} className="fr-pic" src={m.photo} alt={m.name} />
      ))}
    </span>
  );
}

/** A winner's share button, with the post text and page of that award. */
function Share({ slug }: { slug: string }) {
  const a = awards.find((x) => x.slug === slug);
  return a?.who ? <ShareButton slug={slug} what={`${a.who}, ${a.place}`} text={a.text} url={`${site.siteUrl}/leaderboard/${slug}`} /> : null;
}

/** The winner's details, set like the ID card: a small label over the value in bold capitals. */
function Info({ w }: { w: Winner }) {
  if (!w.team) return <h3 className="fr-name is-tba">To be announced</h3>;
  const names = w.names ?? w.people?.map((m) => m.name) ?? [];
  const project = w.project ?? teamEntry(w.team)?.project;
  return (
    <div className="fr-info">
      <div>
        <span className="fr-label">Team</span>
        <h3 className="fr-val">{w.team}</h3>
      </div>
      {names.length > 0 && (
        <div>
          <span className="fr-label">{names.length > 1 ? "Names" : "Name"}</span>
          {names.map((n) => (
            <p key={n} className="fr-val is-small">{n}</p>
          ))}
        </div>
      )}
      {project && (
        <div>
          <span className="fr-label">Project</span>
          <p className="fr-val is-small">{project}</p>
        </div>
      )}
    </div>
  );
}

function Prize({ w, rank }: { w: Winner; rank: 1 | 2 | 3 }) {
  const t = teamEntry(w.team);
  return (
    <li className={`fr-prize fr-prize-${rank}`} id={`prize-${rank}`}>
      <div className="fr-card">
        <Share slug={`${["1st", "2nd", "3rd"][rank - 1]}-prize`} />
        <Photo people={w.people} />
        <span className="fr-place">{["1st", "2nd", "3rd"][rank - 1]} prize</span>
        <Info w={w} />
        {(w.url || t) && <Visit url={w.url ?? t?.url} repo={t?.repo} />}
      </div>
      <div className="lb-block" aria-hidden>
        <span className="lb-num">{rank}</span>
        <Laurel />
      </div>
    </li>
  );
}

export default function Leaderboard() {
  const { teams, published, updated } = leaderboard;
  const { prizes, tracks, feedback } = finalResults;

  return (
    <>
      {/* Until results go live, send visitors back to the homepage. */}
      <script
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: `if(Date.now()<Date.parse(${JSON.stringify(site.resultsAt)}))location.replace("/");` }}
      />
      <Reveal />
      <Nav links={nav} cta={site.primaryCta} />

      <main className={`lb-page ${anton.variable}`}>
        <header className="lb-header">
          <h1 className="page-title fr-title">
            <Leaves />
            <span>
              Final <span className="px-letter">r</span>esults
            </span>
            <Leaves flip />
          </h1>
          <p className="lb-intro">
            <mark className="lb-hl">Buildathon 2026 · Grand Finale winners</mark>
          </p>
        </header>

        <ol className="fr-top" aria-label="Prize winners">
          {prizes.map((w, i) => <Prize key={i} w={w} rank={(i + 1) as 1 | 2 | 3} />)}
        </ol>

        <section className="fr-part" aria-labelledby="fr-tracks">
          <h2 id="fr-tracks" className="fr-leafy"><Leaves /><span>Best <span className="px-letter">t</span>racks</span><Leaves flip /></h2>
          <ul className="fr-tracks">
            {tracks.map((w, i) => {
              const t = teamEntry(w.team);
              return (
                <li key={i} className="fr-card" id={`track-${i + 1}`}>
                  <Share slug={w.track.toLowerCase().replace(/ /g, "-")} />
                  <Photo people={w.people} />
                  <span className="fr-place">{w.track || `Track ${i + 1}`}</span>
                  <Info w={w} />
                  {(w.url || t) && <Visit url={w.url ?? t?.url} repo={t?.repo} />}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="fr-part" aria-labelledby="fr-feedback">
          <h2 id="fr-feedback">Developer <span className="px-letter">c</span>ensus</h2>
          <div className="fr-card fr-feedback fr-census" id="developer-census">
            <Share slug="best-feedback" />
            <Photo people={feedback.photo ? [{ name: feedback.name, photo: feedback.photo }] : []} />
            <div>
              <span className="fr-place">Best feedback</span>
              <div className="fr-info"><div><span className="fr-label">Name</span><h3 className="fr-val">{feedback.name}</h3></div></div>
              <p className="fr-proj">For the most useful feedback on Geniffy</p>
            </div>
          </div>
        </section>

        <section className="fr-part fr-online" aria-labelledby="fr-online">
          <h2 id="fr-online">Online <span className="px-letter">r</span>ound</h2>
          <p className="fr-sub">The top 30 teams that reached the finale, scored out of 100.</p>
        <ol className="lb-list" aria-label="Online round, ranks 1 to 30">
          {teams.slice(0, 30).map((t, i) => (
            <li key={i} className="lb-row">
              <span className="lb-rank">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V17h3v3H8v-3h3v-2.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3Zm-1 4v1a2 2 0 0 0 1.4 1.9A7 7 0 0 1 7 8V7H6Zm12 0v1a7 7 0 0 1-.4 1.9A2 2 0 0 0 19 8V7h-1Z" />
                </svg>
                {i + 1}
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

        {updated && (
          <p className="lb-updated">
            <span>Online round scores from <time>{updated}</time></span>
          </p>
        )}
        </section>
      </main>

      <Footer />
      <PartyPoppers />
    </>
  );
}

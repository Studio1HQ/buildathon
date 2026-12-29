import type { Metadata } from "next";
import type React from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/compose-icons";
import { Faq, Nav, Reveal } from "@/components/Interactive";
import { Px, Wordmark } from "@/components/Logo";
import { ExternalLink, Footer, PixelTitle, SectionHead, SideVox } from "@/components/Site";
import { DiscordLogo } from "@/components/DiscordLogo";
import { CountUp } from "@/components/CountUp";
import { SubmitDialog } from "@/components/SubmitDialog";
import { Voxel, sprites } from "@/components/Voxel";
import { faq, buildDay, judges, nav, rounds, site, sponsors, tierLabel, timeline, welcome, type Person } from "@/lib/content";
import { finalsOut } from "@/lib/finalResults";
import { buildathonLd } from "@/lib/seo";
import { STATEMENTS, OPEN_INNOVATION, code } from "@/lib/problemStatements";
import { Caveat } from "next/font/google";

// Handwritten note under the hero's submit button.
const hand = Caveat({ subsets: ["latin"], weight: ["500"], display: "block", preload: true });

const TONES = ["blue", "orange", "green", "purple", "pink"] as const;
/** "13:45", "14:30" -> "1:45 – 2:30 PM"; AM/PM is written once unless the slot crosses noon. */
function slot12(from: string, to?: string) {
  const parse = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return { t: `${h % 12 || 12}:${String(m).padStart(2, "0")}`, ap: h < 12 ? "AM" : "PM" };
  };
  const a = parse(from);
  if (!to) return `${a.t} ${a.ap}`;
  if (to === "onwards") return `${a.t} ${a.ap} onwards`;
  const b = parse(to);
  return a.ap === b.ap ? `${a.t} – ${b.t} ${b.ap}` : `${a.t} ${a.ap} – ${b.t} ${b.ap}`;
}
/** Key dates calendar: December 2026 starts on a Tuesday (one blank cell with Monday first). */
const CAL_OFFSET = 1;
const CAL_EVENTS: [number, number][] = [[10, 10], [12, 19], [19, 19], [20, 22], [23, 23], [26, 26]];
const CAL_TONES = ["blue", "orange", "green", "purple", "pink", "yellow"] as const;

/** Prize banner decoration: a few coin stacks and loose pixel bits, scattered. */
const PB_COINS: React.CSSProperties[] = [
  { left: "6%", top: "18%", width: 58 },
  { left: "13%", bottom: "14%", width: 38, opacity: 0.9 },
  { left: "3%", top: "56%", width: 26, opacity: 0.75 },
  { right: "7%", top: "20%", width: 50 },
  { right: "14%", bottom: "16%", width: 34, opacity: 0.85 },
  { right: "3%", top: "62%", width: 24, opacity: 0.7 },
]
const PB_BITS: React.CSSProperties[] = [
  { left: "18%", top: "14%", width: 12, height: 12 },
  { left: "21%", top: "22%", width: 8, height: 8, opacity: 0.6 },
  { left: "8%", top: "44%", width: 10, height: 10, opacity: 0.7 },
  { left: "21%", bottom: "32%", width: 8, height: 8, opacity: 0.55 },
  { right: "19%", top: "12%", width: 10, height: 10, opacity: 0.75 },
  { right: "9%", top: "46%", width: 12, height: 12 },
  { right: "23%", bottom: "32%", width: 8, height: 8, opacity: 0.6 },
  { right: "9%", bottom: "8%", width: 10, height: 10, opacity: 0.7 },
];

type SpriteName = keyof typeof sprites;

// Floating 3D objects around the hero
const floaters: [SpriteName, string][] = [
  ["gear", "f-gear"],
  ["rainbow", "f-rainbow"],
  ["heart", "f-heart"],
  ["smiley", "f-smiley"],
  ["trophy", "f-trophy"],
  ["tv", "f-tv"],
  ["picture", "f-picture"],
];

/** Placeholder names: only their length shows, blurred. The real lineup is not in the page. */
const HIDDEN_NAMES = ["Xxxxxx Xxxxxxxx", "Xxxxx Xxxxxx", "Xxxxxxx Xxxxx", "Xxxx Xxxxxxxxx", "Xxxxxxxx Xxxx", "Xxxxx Xxxxxxx"];

// Each card sits on one of the brand colours: named judges first, then the ones still to be revealed.
const JURY_BG = ["#2f8cff", "#f26a1b", "#5b4bdb", "#2fbf4a", "#ffc72c", "#ff6fa8"];

function People({ list }: { list: Person[] }) {
  return (
    <div className="people jury stagger">
      {list.map((p, i) =>
        p.photo ? (
          <div key={p.name} className="jury-card">
            <span className="jury-photo" style={{ background: JURY_BG[i % JURY_BG.length] }}>
              <span className="jury-px" aria-hidden />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.photo.replace(".webp", "-cut.webp")} alt={p.name} draggable={false} />
            </span>
            <p className="jury-name">{p.name}</p>
            <p className="jury-role">{p.role}</p>
            <p className="jury-org">{p.org}</p>
          </div>
        ) : (
          <div key={i} className="jury-card jury-tbr">
            <span className="jury-photo" style={{ background: JURY_BG[i % JURY_BG.length] }}>
              <span className="jury-px" aria-hidden />
              <Voxel sprite={sprites.question} className="jury-q" />
            </span>
            <p className="jury-name" aria-label="Judge to be revealed">
              <span aria-hidden>{HIDDEN_NAMES[i % HIDDEN_NAMES.length]}</span>
            </p>
            <p className="jury-role">Judge</p>
            <p className="jury-org">To be revealed</p>
          </div>
        ),
      )}
    </div>
  );
}

// The Buildathon of 2026, kept as an archive. The site's main page is the New Year's Hack (../(hack)/page.tsx), whose footer links here. Title and share picture come from the layout.
export const metadata: Metadata = { alternates: { canonical: "/buildathon-2026" } };

export default function Buildathon2026() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildathonLd()).replace(/</g, "\\u003c") }} />
      <Reveal />
      <Nav links={nav} cta={site.primaryCta} />

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          {floaters.map(([s, c]) => (
            <div key={c} className={`floater ${c}`} data-parallax={c.length % 2 ? "0.12" : "-0.08"} aria-hidden>
              <Voxel sprite={sprites[s]} />
            </div>
          ))}

          <div className="hero-center">
            <h1 className="sr-only">Buildathon by Studio1</h1>
            <Wordmark date={site.dateDisplay} />
            <p className="hero-intro">{site.intro}</p>
            <div className="ctas">
              <ExternalLink href={site.registerUrl} className="btn btn-blue when-open">
                Register now
              </ExternalLink>
              <Link href="/buildathon-2026/guide" className="btn btn-dark btn-icon when-closed">
                <span style={{ display: "contents" }}><Icon name="book" size={18} strokeWidth={1.75} /></span>
                Hacker guide
              </Link>
              <span className="hero-submit-wrap when-open">
                <SubmitDialog submitUrl={site.submitUrl} registerUrl={site.registerUrl} deadline="20 December" className="btn btn-green btn-icon hero-submit">
                  <Icon name="upload" size={18} strokeWidth={1.75} />
                  Submit your project
                </SubmitDialog>
                <span className={`hero-note ${hand.className}`} aria-hidden>
                  <svg viewBox="0 0 40 36" width="30" height="27" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M36 30C22 30 12 22 9 6" />
                    <path d="M3 11l6-6 6 6" />
                  </svg>
                  extended till 20th Dec
                </span>
              </span>
              <span className="hero-submit-wrap when-closed">
                {finalsOut ? (
                  <Link href="/buildathon-2026/leaderboard" className="btn btn-green btn-icon hero-submit when-finale">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 20h16" /><rect x="5" y="11" width="4" height="9" rx="1" /><rect x="10" y="6" width="4" height="14" rx="1" /><rect x="15" y="14" width="4" height="6" rx="1" /></svg>
                    Final results are here
                  </Link>
                ) : (
                  <ExternalLink href={site.finaleSubmitUrl} className="btn btn-green btn-icon hero-submit when-finale">
                    <Icon name="upload" size={18} strokeWidth={1.75} />
                    Submit your project
                  </ExternalLink>
                )}
                <Link href="/buildathon-2026/leaderboard" className="btn btn-violet btn-icon hero-submit when-results when-pre-finale">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 20h16" /><rect x="5" y="11" width="4" height="9" rx="1" /><rect x="10" y="6" width="4" height="14" rx="1" /><rect x="15" y="14" width="4" height="6" rx="1" /></svg>
                  See leaderboard
                </Link>
                <span className="btn btn-violet btn-icon hero-submit btn-soon when-pre-results" aria-disabled="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 20h16" /><rect x="5" y="11" width="4" height="9" rx="1" /><rect x="10" y="6" width="4" height="14" rx="1" /><rect x="15" y="14" width="4" height="6" rx="1" /></svg>
                  Leaderboard on {site.resultsDate}
                </span>
                <span className={`hero-note ${hand.className}`} aria-hidden>
                  <svg viewBox="0 0 40 36" width="30" height="27" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M36 30C22 30 12 22 9 6" />
                    <path d="M3 11l6-6 6 6" />
                  </svg>
                  <span className="when-pre-results">results on {site.resultsDate}</span>
                  <span className="when-results when-pre-finale">results are live</span>
                  <span className="when-finale">{finalsOut ? "meet the winners" : "closes at 4 PM, 26 Dec"}</span>
                </span>
              </span>
              <Link href="/buildathon-2026/hall-of-fame" className="btn btn-violet btn-icon hero-fame when-finale">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 5.5H4V7a3.5 3.5 0 0 0 3.4 3.5M17 5.5h3V7a3.5 3.5 0 0 1-3.4 3.5" /><path d="M12 14v3.5M8.5 20.5h7M9.5 20.5a2.5 3 0 0 1 5 0" /></svg>
                Hall of fame
              </Link>
            </div>
          </div>
        </section>

        {/* WELCOME */}
        <section id="about" className="section reveal">
          <SideVox name="rainbow" side="left" top="90px" size={130} tilt={-12} />
          <SectionHead tag="Welcome" title="Welcome to Bui[l]dathon" icon="smiley" />
          <p className="welcome-lead">{welcome.lead}</p>
          <div className="prize-card prize-banner">
            {PB_COINS.map((c, i) => (
              <Voxel key={i} sprite={sprites.coin} className={`pb-coin pb-coin-${i + 1}`} style={c} />
            ))}
            {PB_BITS.map((b, i) => (
              <span key={i} className="pb-bit" style={b} aria-hidden />
            ))}
            <span className="pb-label">{welcome.prize.label}</span>
            <strong className="prize-big prize-title" aria-label={welcome.prize.amount}><CountUp to={20000} prefix="₹" suffix={<Px>+</Px>} /></strong>
            <p className="prize-line">{welcome.prize.detail}</p>
          </div>
          <div className="welcome-body">
            <p>
              Buildathon 2026 is by{" "}
              <a href="https://www.studio1hq.com" target="_blank" rel="noopener noreferrer" className="wb-studio">
                <img src="/studio1-logo.svg" alt="Studio1" />
              </a>
              . This December, Buildathon runs in <mark className="wb-hl">two rounds</mark>. Every registered team takes on a <mark className="wb-hl">one-week online build</mark> between <mark className="wb-hl">12 and 20 December</mark>, and the top teams meet at{" "}
              <span className="venue-reveal">
                <a href={site.venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="venue-name">
                  {site.venue.short}
                </a>
                <span className="venue-card" aria-hidden>
                  <img src="/venue/rerf-campus.webp" alt="" loading="lazy" />
                  <span className="venue-card-text">
                    <b>{site.venue.name}</b>
                    <span>{site.venue.area} · Open in Google Maps</span>
                  </span>
                </span>
              </span>{" "}
              on <mark className="wb-hl">26 December</mark> for a <mark className="wb-hl">one-day Buildathon</mark> from 10 AM, with the closing ceremony at 5 PM. Bring a team of your own, or find the people who think differently and build something none of you could make alone.
            </p>
            <p>
              Buildathon is for ambitious first attempts, long debugging sessions, practical mentorship and a final demo you can be proud to ship. On Buildathon day, <mark className="wb-hl">lunch is on us</mark>, so your team can stay focused on building.
            </p>
          </div>
        </section>

        {/* FORMAT */}
        <section id="format" className="section reveal">
          <SideVox name="cursor" side="right" top="130px" size={80} tilt={-14} />
          <SectionHead tag="Format" title="How it wor[k]s" icon="gear" />
          <p className="fmt-sub">Two rounds: a one-week online build, then one Buildathon day in person.</p>
          <div className="fmt-grid stagger">
            <article className="fmt-card">
              <Voxel sprite={sprites.calendar} className="fmt-vox" />
              <span className="fmt-k">Format</span>
              <h3>Two rounds</h3>
              <p>One&#8209;week online build → top teams → one Buildathon day.</p>
            </article>
            <article className="fmt-card">
              <Voxel sprite={sprites.coins} className="fmt-vox" />
              <span className="fmt-k">Prize pool</span>
              <h3>{welcome.prize.amount}</h3>
              <p>In credits, goodies, swag, prizes and careers at Studio1.</p>
            </article>
            <Link href="#domains" className="fmt-card fmt-link">
              <Voxel sprite={sprites.bulb} className="fmt-vox" />
              <span className="fmt-k">Domains</span>
              <h3>{STATEMENTS.length + 1} Domains</h3>
              <p>{STATEMENTS.length} real problem statements and one open innovation track. Each team picks one.</p>
            </Link>
          </div>
          <div className="rounds-panel">
            <div className="rounds-head">
              <h3>Rounds</h3>
              <p>Every team builds in the online round. The best teams come to Buildathon day.</p>
            </div>
            <div className="rounds-grid">
              {rounds.map((r) => (
                <article key={r.k} className="round-card">
                  <span className="fmt-k">{r.k} · {r.mode}</span>
                  <strong className="round-date">{r.date}</strong>
                  <h4>{r.title}</h4>
                  <p>{r.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section id="timeline" className="section reveal">
          <SideVox name="star" side="left" top="90px" size={100} tilt={-10} />
          <SectionHead tag="Timeline" title="Key d[a]tes" icon="calendar" />
          <div className="cal-wrap stagger">
            <div className="cal" aria-label="December 2026 calendar">
              <div className="cal-head">
                <strong>December 2026</strong>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/topbar/buildathon-wordmark-white.png" alt="Buildathon" className="cal-brand-img" />
              </div>
              <div className="cal-grid">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                  <span key={d} className="cal-wd">{d}</span>
                ))}
                {Array.from({ length: CAL_OFFSET }, (_, i) => <span key={`b${i}`} />)}
                {Array.from({ length: 31 }, (_, i) => {
                  const day = i + 1;
                  const k = CAL_EVENTS.findLastIndex(([s, e]) => day >= s && day <= e);
                  const ev = k >= 0 ? CAL_EVENTS[k] : null;
                  const single = ev && ev[0] === ev[1];
                  return (
                    <span key={day} className={ev ? (single ? "cal-day cal-on" : "cal-day cal-range") : "cal-day"} data-tone={ev ? CAL_TONES[k] : undefined} data-start={ev && !single && (day === ev[0] || (CAL_OFFSET + i) % 7 === 0 || CAL_EVENTS.findLastIndex(([s, e]) => day - 1 >= s && day - 1 <= e) !== k) ? "" : undefined} data-end={ev && !single && (day === ev[1] || (CAL_OFFSET + i) % 7 === 6 || CAL_EVENTS.findLastIndex(([s, e]) => day + 1 >= s && day + 1 <= e) !== k) ? "" : undefined}>
                      {day}
                    </span>
                  );
                })}
              </div>
            </div>
            <ol className="cal-list">
              {timeline.map((t, i) => (
                <li key={t.title} data-tone={CAL_TONES[i]}>
                  <i className="cal-dot" aria-hidden />
                  <span className="cal-date">{t.date}</span>
                  <span className="cal-text">
                    <strong>{t.title}</strong>
                    <span>{t.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <p className="provisional">{site.provisional}</p>
        </section>

        {/* BUILDATHON DAY */}
        <section id="buildathon-day" className="section reveal">
          <SideVox name="tv" side="right" top="110px" size={110} tilt={10} />
          <SectionHead tag="Buildathon day" title="Buildathon [d]ay flow" icon="trophy" />
          <p className="hd-meta">
            <span>{buildDay.date}</span>
            <i aria-hidden />
            <span>{buildDay.hours}</span>
            <i aria-hidden />
            <a href={site.venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="hd-venue">{site.venue.short}</a>
          </p>
          <ol className="hd-flow stagger">
            {buildDay.items.map((h, i) => (
              <li key={i} className={h.meal ? "hd-meal" : undefined}>
                <Voxel sprite={sprites[h.icon as SpriteName]} className="hd-vox" />
                <span className="hd-time px-text">{slot12(h.from, h.to)}</span>
                <span className="hd-title">
                  {h.title}
                  {h.body && <span className="hd-body">{h.body}</span>}
                </span>
              </li>
            ))}
          </ol>
          <div className="ctas">
            <Link href="/buildathon-2026/guide" className="btn btn-blue btn-icon">
              <Icon name="book" size={18} strokeWidth={1.75} />
              Open the hacker guide
            </Link>
          </div>
          <p className="provisional">{buildDay.note}</p>
        </section>

        {/* DOMAINS */}
        <section id="domains" className="section reveal">
          <SideVox name="bulb" side="left" top="100px" size={90} tilt={-8} />
          <SectionHead tag="Domains" title="Pick a trac[k]" icon="bulb" />
          <div className="tracks stagger">
            {[...STATEMENTS, OPEN_INNOVATION].map((ps, i) => {
              const open = i === STATEMENTS.length;
              return (
                <Link key={ps.title} href={`/buildathon-2026/problem-statements#${code(i + 1).toLowerCase()}`} className={open ? "track track-open" : "track"} data-tone={open ? undefined : TONES[i % TONES.length]}>
                  {open && (
                    <span className="track-spectrum" aria-hidden>
                      {TONES.map((t) => <span key={t} data-tone={t} />)}
                    </span>
                  )}
                  <span className="track-meta">
                    <span className="track-k">{code(i + 1)}</span>
                    <span className="track-d">{ps.track}</span>
                  </span>
                  <strong>{ps.title}</strong>
                  <span className="track-hook">{ps.hook}</span>
                  <span className="track-go">Read more</span>
                </Link>
              );
            })}
          </div>
          <div className="ctas">
            <Link href="/buildathon-2026/problem-statements" className="btn btn-dark btn-icon">
              <Icon name="brief" size={18} strokeWidth={1.75} />
              View problem statements
            </Link>
          </div>
        </section>

        {/* RULE BOOK */}
        <section className="section reveal">
          <div className="banner">
            <Voxel sprite={sprites.book} className="banner-vox" />
            <div className="banner-text">
              <h3>
                The rule book
              </h3>
              <p>The two paths, the Geniffy quickstart, agent prompts, what to submit and how projects are judged.</p>
            </div>
            <Link href={site.rulebookUrl} className="btn btn-blue btn-icon">
              <Icon name="book" size={18} strokeWidth={1.75} />
              Open the rule book
            </Link>
          </div>
        </section>

        {/* JUDGES */}
        <section id="judges" className="section reveal">
          <SideVox name="bulb" side="left" top="90px" size={90} tilt={-8} />
          <SideVox name="star" side="right" top="70px" size={84} tilt={12} />
          <SideVox name="medal" side="left" top="420px" size={70} tilt={10} />
          <SideVox name="trophy" side="right" top="400px" size={92} tilt={-10} />
          <SectionHead tag="Jury" title="Meet the [j]udges" />
          <People list={judges} />
        </section>

        {/* SPONSORS */}
        <section id="sponsors" className="section reveal">
          <SideVox name="gear" side="right" top="130px" size={130} tilt={14} />
          <SectionHead tag="Sponsors" title="Bac[k]ed by" icon="heart" />
          <div className="tiers">
            {(["main", "partner", "community"] as const).map((tier) => {
              const list = sponsors.filter((s) => s.tier === tier);
              if (!list.length) return null;
              return (
                <div key={tier} className={`tier tier-${tier}`}>
                  <p className="tier-name">{tierLabel[tier]}</p>
                  <div className="tier-logos">
                    {list.map((s) => {
                      // eslint-disable-next-line @next/next/no-img-element
                      const mark = s.logo ? <img src={s.logo} alt={s.name} className="tier-logo" data-name={s.name.toLowerCase()} draggable={false} /> : <span className="sponsor-name">{s.name}</span>;
                      const url = s.link ?? s.href;
                      return url ? (
                        <ExternalLink key={s.name} href={url} className="tier-tile" aria-label={s.name}>
                          {mark}
                        </ExternalLink>
                      ) : (
                        <div key={s.name} className="tier-tile">
                          {mark}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section reveal">
          <SideVox name="picture" side="left" top="90px" size={130} tilt={-14} />
          <SectionHead tag="FAQ" title="Q[u]estions" icon="bulb" />
          <Faq items={faq} />
        </section>

        {/* FINAL CTA */}
        <section id="register" className="section final reveal">
          <div className="final-vox" aria-hidden>
            <Voxel sprite={sprites.smiley} className="fv fv-1" />
            <Voxel sprite={sprites.rainbow} className="fv fv-2" />
            <Voxel sprite={sprites.gear} className="fv fv-3" />
          </div>
          <h2>Ready to bui<span className="px-letter">l</span>d?</h2>
          <p className="final-sub">Register your team, then say hello on Discord.</p>
          <div className="ctas">
            <ExternalLink href={site.registerUrl} className="btn btn-blue when-open">
              Register now
            </ExternalLink>
            <span className="btn btn-icon btn-closed when-closed" aria-disabled="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              Registrations closed
            </span>
            <ExternalLink href={site.discordUrl} className="btn btn-discord btn-icon">
              <DiscordLogo />
              Join our Discord
            </ExternalLink>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

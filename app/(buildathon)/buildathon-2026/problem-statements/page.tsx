import Link from "next/link";
import type { Metadata } from "next";
import { share } from "@/lib/seo";
import "../rulebook/rulebook.css";
import "./problem-statements.css";
import { Nav, Reveal } from "@/components/Interactive";
import { ExternalLink, Footer } from "@/components/Site";
import { DiscordLogo } from "@/components/DiscordLogo";
import { nav, site } from "@/lib/content";
import { OPEN_INNOVATION, STATEMENTS, code, type PS } from "@/lib/problemStatements";
import { PsCopyMd, PsCopyOne } from "./PsCopyMd";
import { PsBrief } from "./PsBrief";

export const metadata: Metadata = {
  title: "Problem statements",
  description:
    "Buildathon 2026 problem statements are live. Five real problems from Kolkata and Bengal: hospitals, neighbourhood shops, classrooms, farming and coding teams, plus open innovation. Build a working product with Geniffy and show real impact. Submissions open until 20 Dec 2026, 11:59 PM IST.",
  alternates: { canonical: "/buildathon-2026/problem-statements" },
  openGraph: share("/buildathon-2026/problem-statements", "Problem statements"),
};

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const RESOURCES = [
  {
    label: "Rule book",
    meta: "Setup, judging, submission",
    href: "/buildathon-2026/rulebook",
    tone: "blue",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h13" />
        <path d="M9 7h6M9 11h4" />
      </svg>
    ),
  },
  {
    label: "Logos and brand assets",
    meta: "PNG and SVG",
    href: "/buildathon-2026/brand-kit",
    tone: "logo",
    // eslint-disable-next-line @next/next/no-img-element
    icon: <img src="/brand-kit/buildathon-icon.svg" alt="" />,
  },
  {
    label: "GitHub template",
    meta: "README.md and banner",
    href: "/buildathon-2026/brand-kit#github",
    tone: "dark",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.3-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.74.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    label: "Presentation template",
    meta: "PPTX and PDF",
    href: "/buildathon-2026/brand-kit#deck",
    tone: "orange",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M12 16v4M8 20h8M7 12l3-3 2 2 4-4" />
      </svg>
    ),
  },
];

function Resources() {
  return (
    <nav className="ps-res" aria-label="Resources">
      {RESOURCES.map((r) => (
        <Link key={r.href} href={r.href} className="ps-res-btn" data-res={r.tone}>
          <i className="ps-res-icon" data-res={r.tone} aria-hidden>
            {r.icon}
          </i>
          {r.label}
        </Link>
      ))}
    </nav>
  );
}

const TONES = ["blue", "orange", "green", "purple", "pink"] as const;

function Brief({ ps }: { ps: PS }) {
  return (
    <>
      <div className="ps-body">
        <div className="ps-col">
          <h4>The problem</h4>
          <p>{ps.problem}</p>
          <h4>Who it hurts</h4>
          <p>{ps.who}</p>
        </div>
        <div className="ps-col">
          <h4>What to build</h4>
          <p>{ps.build}</p>
          <h4>Must have</h4>
          <ul className="ps-list">
            {ps.must.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="ps-foot">
        <div className="ps-geniffy">
          <h4>Build it with Geniffy</h4>
          <ul className="ps-list">
            {ps.geniffy.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
        <div className="ps-demo">
          <h4>The demo</h4>
          <p>{ps.demo}</p>
          <p className="ps-stretch">
            <b>Stretch</b> {ps.stretch}
          </p>
        </div>
      </div>
      <div className="ps-ideas">
        <h4>Idea starters</h4>
        <ul className="ps-list">
          {ps.ideas.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="ps-seen">
          <b>Seen before</b> {ps.seen}
        </p>
      </div>
    </>
  );
}

function Meta({ ps, c }: { ps: PS; c: string }) {
  return (
    <div className="ps-card-meta">
      <span className="ps-code">{c}</span>
      <span className="ps-track">{ps.track}</span>
    </div>
  );
}

function Title({ ps }: { ps: PS }) {
  return (
    <>
      <h3>{ps.title}</h3>
      <p className="ps-hook">{ps.hook}</p>
      <p className="ps-summary">{ps.summary}</p>
    </>
  );
}

function Card({ ps, n, open }: { ps: PS; n: number; open?: boolean }) {
  const c = code(n);
  const tone = open ? undefined : TONES[(n - 1) % TONES.length];
  const spectrum = open && (
    <div className="ps-spectrum" aria-hidden>
      {TONES.map((t) => (
        <span key={t} data-tone={t} />
      ))}
    </div>
  );
  return (
    <article id={c.toLowerCase()} className={open ? "ps-card ps-card-open" : "ps-card"} data-tone={tone}>
      {spectrum}
      <PsCopyOne n={n} code={c} />
      <Meta ps={ps} c={c} />
      <Title ps={ps} />
      <div className="ps-actions">
        <PsBrief n={n} code={c} label={`${c} ${ps.title}`} tone={tone} dark={open} meta={<>{spectrum}<Meta ps={ps} c={c} /></>}>
          <Title ps={ps} />
          <Brief ps={ps} />
        </PsBrief>
      </div>
    </article>
  );
}

export default function ProblemStatements() {
  return (
    <>
      <Reveal />
      <Nav links={nav} cta={site.primaryCta} />

      <main className="rb ps">
        <header className="rb-hero">
          <span className="status">
            <span className="dot" aria-hidden />
            Problem statements and submissions are live
          </span>
          <h1 className="page-title">
            Pro<span className="px-letter">b</span>lem statements
          </h1>
          <p className="hero-intro">Five real problems from Kolkata and Bengal, and open innovation. Build a product that remembers, and show real impact.</p>
          <p className="ps-meta">Online round 12 – 20 Dec · Deadline extended to {site.registrationDeadline}, 11:59 PM IST</p>
          <div className="ctas">
            <ExternalLink href={site.registerUrl} className="btn btn-blue when-open">
              Register your team
            </ExternalLink>
            <span className="btn btn-icon btn-closed when-closed" aria-disabled="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              Registrations closed
            </span>
            <div className="ps-split">
              <Link href={site.rulebookUrl} className="ps-split-main">
                Read the rule book
              </Link>
              <PsCopyMd />
            </div>
          </div>
        </header>

        <div className="rb-rule">
          <span className="rb-rule-tag">Every problem statement</span>
          <p>
            Your project must <b>save useful information with Geniffy and bring it back when it is needed later</b>. The demo shows four steps: save, return, retrieve and continue.
          </p>
          <p>
            <b>Real impact, not a chatbot.</b> Don&apos;t build a basic chatbot or a thin wrapper around a model. Build a working product that solves a real problem for a real user, and show what changes for them because it remembers.
          </p>
          <p className="rb-rule-warn">Projects whose demo doesn&apos;t show Geniffy saving and bringing back information are not eligible for judging.</p>
        </div>

        <Resources />

        <section id="statements" className="rb-sec">
          <div className="ps-head">
            <span className="rb-way-tag">Real problems</span>
            <h2>Pick a problem worth solving</h2>
            <p>Choose one of five problem statements or open innovation. Every project is a working product that solves a real problem and remembers, built with Geniffy. Open a brief for the details, or copy it as Markdown for your coding agent.</p>
          </div>
          <div className="ps-grid">
            {STATEMENTS.map((ps, i) => (
              <Card key={ps.title} ps={ps} n={i + 1} />
            ))}
            <Card ps={OPEN_INNOVATION} n={STATEMENTS.length + 1} open />
          </div>
        </section>

        <aside className="rb-help ps-help">
          <span className="ps-help-icon" aria-hidden>
            <DiscordLogo className="ps-help-logo" />
          </span>
          <div>
            <b>Need any help?</b>
            <p>For any help with your project, reach the Studio1 team on Discord.</p>
          </div>
          <ExternalLink href={site.discordUrl} className="btn btn-discord btn-icon">
            <DiscordLogo />
            Join our Discord
          </ExternalLink>
        </aside>
      </main>

      <Footer />
    </>
  );
}

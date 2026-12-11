import Link from "next/link";
import type { Metadata } from "next";
import "../rulebook/rulebook.css";
import "./problem-statements.css";
import { Nav, Reveal } from "@/components/Interactive";
import { ExternalLink, Footer } from "@/components/Site";
import { DiscordLogo } from "@/components/DiscordLogo";
import { nav, site } from "@/lib/content";
import { PATH_1, PATH_2, type PS } from "@/lib/problemStatements";
import { PsCopyMd } from "./PsCopyMd";

export const metadata: Metadata = {
  title: "Problem statements",
  description:
    "Buildathon 2026 problem statements are live. Pick one of eleven problems across two paths, Geniffy inside a product or Geniffy across coding agents, or open innovation, and build memory that comes back when it is needed. Registrations open until 19 Dec 2026.",
  alternates: { canonical: "/problem-statements" },
  openGraph: { url: "/problem-statements", title: "Problem statements | Buildathon 2026 by Studio1" },
};

const TONES = ["blue", "orange", "green", "purple", "pink", "yellow"] as const;

function Card({ ps, n }: { ps: PS; n: number }) {
  return (
    <article className="ps-card" data-tone={TONES[(n - 1) % TONES.length]}>
      <div className="ps-card-top">
        <span className="ps-code">PS-{String(n).padStart(2, "0")}</span>
        <span className="ps-track">{ps.track}</span>
      </div>
      <h3>{ps.title}</h3>
      <dl>
        <div>
          <dt>The problem</dt>
          <dd>{ps.problem}</dd>
        </div>
        <div>
          <dt>What to build</dt>
          <dd>{ps.build}</dd>
        </div>
        <div>
          <dt>Where Geniffy fits</dt>
          <dd>{ps.fit}</dd>
        </div>
      </dl>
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
            Problem statements are live
          </span>
          <h1 className="page-title">
            Pro<span className="px-letter">b</span>lem statements
          </h1>
          <p className="hero-intro">Pick one of eleven problems and build memory that comes back when it is needed.</p>
          <p className="ps-meta">Online round 12 – 19 Dec · Registrations open till {site.registrationDeadline}</p>
          <div className="ctas">
            <ExternalLink href={site.registerUrl} className="btn btn-blue">
              Register your team
            </ExternalLink>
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
          <p className="rb-rule-warn">Projects whose demo doesn&apos;t show Geniffy saving and bringing back information are not eligible for judging.</p>
        </div>

        <section id="path-1" className="rb-sec">
          <div className="ps-head">
            <span className="rb-way-tag">Path 1 · Geniffy inside a product</span>
            <h2>Give every user a memory</h2>
            <p>Build a consumer app or website with the Python or TypeScript SDK, or the REST API. One space per user.</p>
          </div>
          <div className="ps-grid">
            {PATH_1.map((ps, i) => (
              <Card key={ps.title} ps={ps} n={i + 1} />
            ))}
          </div>
        </section>

        <section id="path-2" className="rb-sec">
          <div className="ps-head">
            <span className="rb-way-tag">Path 2 · Geniffy across coding agents</span>
            <h2>Give your agents a shared memory</h2>
            <p>Build a coding workflow with the MCP server or the coding-agent plugins. One shared space for the project.</p>
          </div>
          <div className="ps-grid">
            {PATH_2.map((ps, i) => (
              <Card key={ps.title} ps={ps} n={PATH_1.length + i + 1} />
            ))}
          </div>
        </section>

        <section id="open-innovation" className="rb-sec">
          <div className="ps-head">
            <span className="rb-way-tag">Open innovation · Either path</span>
            <h2>Bring your own problem</h2>
            <p>Don&apos;t see your idea above? Solve a problem you care about, on Path 1 or Path 2.</p>
          </div>
          <article className="ps-card ps-card-open">
            <div className="ps-card-top">
              <span className="ps-code">PS-{String(PATH_1.length + PATH_2.length + 1).padStart(2, "0")}</span>
              <span className="ps-track">Open innovation</span>
            </div>
            <h3>Your problem, your product, with memory at its core</h3>
            <dl>
              <div>
                <dt>The problem</dt>
                <dd>Any real problem a user or a developer faces where forgetting costs time, trust or money.</dd>
              </div>
              <div>
                <dt>What to build</dt>
                <dd>An app, website or AI-assisted workflow of your own design, in any domain.</dd>
              </div>
              <div>
                <dt>Where Geniffy fits</dt>
                <dd>Geniffy saves and brings back information in the core flow, not only in a hello-world call.</dd>
              </div>
              <div>
                <dt>The same bar</dt>
                <dd>Judged on the same criteria as every other statement. The demo shows save, return, retrieve and continue.</dd>
              </div>
            </dl>
          </article>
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

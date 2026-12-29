import type { Metadata } from "next";
import { share } from "@/lib/seo";
import type { ReactNode } from "react";
import Link from "next/link";
import "../rulebook/rulebook.css";
import "../problem-statements/problem-statements.css";
import "./guide.css";
import { Nav } from "@/components/Interactive";
import { ExternalLink, Footer } from "@/components/Site";
import { DiscordLogo } from "@/components/DiscordLogo";
import { nav, site } from "@/lib/content";
import { RbSideNav, type RbGroup } from "../rulebook/RbSideNav";
import { Checklist } from "./Checklist";

// The final day guide: how to get there, the agenda, what to bring, the rules and who to call.
export const metadata: Metadata = {
  title: "Hacker guide: Grand Finale",
  description:
    "Studio1 Buildathon Grand Finale, Saturday 26 December 2026: how to reach the venue from Barrackpore Station, the agenda, what to bring, rules, judging and who to call.",
  alternates: { canonical: "/buildathon-2026/guide" },
  openGraph: share("/buildathon-2026/guide", "Grand Finale hacker guide"),
};

const MAP = "/venue/how-to-reach-rerf.webp";
const PEOPLE = [
  { name: "Shovan", shown: "+91 96799 70826", tel: "+919679970826" },
  { name: "Alokesh", shown: "+91 79085 68867", tel: "+917908568867" },
];

/** The same buttons as on the problem statements page. */
const LINKS = [
  {
    label: "Rule book",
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
    label: "Geniffy setup",
    href: "/buildathon-2026/rulebook#what",
    tone: "logo",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
        <path d="M19 16v4M17 18h4" />
      </svg>
    ),
  },
  {
    label: "GitHub template",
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

const GROUPS: RbGroup[] = [
  { title: "Get there", items: [["reach", "How to reach"], ["agenda", "Agenda"], ["bring", "What to bring"]] },
  { title: "Rules", items: [["entry", "Entry and teams"], ["building", "Building"], ["submission", "Submission and demo"], ["venue", "At the venue"], ["conduct", "Code of conduct"], ["disqualification", "Disqualification"]] },
  { title: "Do well", items: [["judging", "How you are judged"], ["tips", "Making the most of it"]] },
  { title: "Help", items: [["help", "Help and contacts"]] },
];
const TOC = GROUPS.flatMap((g) => g.items);

/** The Google Maps pin in its own colours. */
const MapsLogo = () => (
  <svg className="gd-gmaps" viewBox="0 0 92.3 132.3" aria-hidden>
    <path fill="#1a73e8" d="M60.2 2.2C55.8.8 51 0 46.1 0 32 0 19.3 6.4 10.8 16.5l21.8 18.3L60.2 2.2z" />
    <path fill="#ea4335" d="M10.8 16.5C4.1 24.5 0 34.9 0 46.1c0 8.7 1.7 15.7 4.6 22l28-33.3-21.8-18.3z" />
    <path fill="#4285f4" d="M46.2 28.5c9.8 0 17.7 7.9 17.7 17.7 0 4.3-1.6 8.3-4.2 11.4 0 0 13.9-16.6 27.5-32.7-5.6-10.8-15.3-19-27-22.7L32.6 34.8c3.3-3.8 8.1-6.3 13.6-6.3" />
    <path fill="#fbbc04" d="M46.2 63.8c-9.8 0-17.7-7.9-17.7-17.7 0-4.3 1.5-8.3 4.1-11.3l-28 33.3c4.8 10.6 12.8 19.2 21 29.9l34.1-40.5c-3.3 3.9-8.1 6.3-13.5 6.3" />
    <path fill="#34a853" d="M59.1 109.2c15.4-24.1 33.3-35 33.3-63 0-7.7-1.9-14.9-5.2-21.3L25.6 98c2.6 3.4 5.3 7.3 7.9 11.3 9.4 14.5 6.8 23.1 12.8 23.1s3.4-8.7 12.8-23.2" />
  </svg>
);

const Sec = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="rb-sec">
    <h2>{title}</h2>
    {children}
  </section>
);
const Rules = ({ items }: { items: ReactNode[] }) => (
  <ol className="gd-rules">
    {items.map((r, i) => (
      <li key={i}><span>{r}</span></li>
    ))}
  </ol>
);
const List = ({ items, className = "rb-list" }: { items: ReactNode[]; className?: string }) => (
  <ul className={className}>
    {items.map((r, i) => (
      <li key={i}>{r}</li>
    ))}
  </ul>
);
const Pair = ({ head, rows }: { head: [string, string]; rows: [string, string][] }) => (
  <div className="gd-pair">
    <div className="rb-table">
      <table>
        <thead>
          <tr>
            <th>{head[0]}</th>
            <th>{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a + b}>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
const People = () => (
  <div className="gd-people">
    {PEOPLE.map((p) => (
      <a key={p.tel} href={`tel:${p.tel}`}>
        {/* Lucide "phone" (ISC licence) */}
        <i aria-hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </i>
        <span>Call {p.name}</span>
        <b>{p.shown}</b>
      </a>
    ))}
  </div>
);

export default function Guide() {
  return (
    <>
      <Nav links={nav} cta={site.primaryCta} />

      <main className="rb gd">
        <header className="rb-hero">
          <p className="rb-eyebrow">Grand Finale · Sat 26 Dec 2026 · 10 AM</p>
          <h1 className="page-title">
            Hacker <span className="px-letter">g</span>uide
          </h1>
          <p className="hero-intro">Everything you need for the final day, in one page.</p>
          <p className="gd-meta">
            {site.venue.name}, {site.venue.area}
          </p>
          <div className="gd-hero-ctas">
            <a href="#agenda" className="btn btn-blue">
              See the agenda
            </a>
            <ExternalLink href={site.venue.mapsUrl} className="btn btn-dark btn-icon">
              <MapsLogo />
              Open in Google Maps
            </ExternalLink>
          </div>
        </header>

        <div className="rb-body">
          <RbSideNav groups={GROUPS} label="Hacker guide sections" />
          <div className="rb-main gd-main">
            <nav className="rb-toc" aria-label="On this page">
              <span className="rb-toc-title">On this page</span>
              <ol>
                {TOC.map(([id, label], i) => (
                  <li key={id}>
                    <a href={`#${id}`}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <Sec id="reach" title="How to reach from Barrackpore Station">
              <div className="gd-reach">
                <div>
                  <ol className="gd-steps">
                    <li>
                      <strong>Barrackpore Station</strong>
                      Exit on the <b>Platform No. 1</b> side, then choose one:
                      <List
                        items={[
                          <><b>By auto:</b> turn left for the auto stand and take an auto to <b>Baro Kanthalia</b>.</>,
                          <><b>By bus:</b> board <b>81, E32 or 81/1</b> on the main road. Tell the conductor to let you off at Baro Kanthalia.</>,
                        ]}
                      />
                    </li>
                    <li>
                      <strong>Baro Kanthalia</strong>
                      Walk to <b>Regent College Gate</b>, or take an auto or toto and ask the driver to drop you at the gate.
                    </li>
                    <li>
                      <strong>Regent College Gate</strong>
                      Once inside, ask the security guards to point you to the Regent College building.
                    </li>
                  </ol>
                  <p className="rb-callout">Allow extra time for the last 5 km from the station.</p>
                </div>
                <div className="gd-map-box">
                  <a className="gd-map" href={MAP} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={MAP} alt="Route map from Barrackpore Station along Barrackpore–Barasat Road to Baro Kanthalia, then to Regent College Gate" width={1024} height={1453} />
                  </a>
                  <p className="gd-map-note">Not to scale. Tap to open it full size.</p>
                </div>
              </div>
              <h3>Lost or running late?</h3>
              <People />
            </Sec>

            <Sec id="agenda" title="Agenda">
              <Pair
                head={["Time", "What happens"]}
                rows={[
                  ["10:00 to 10:30 AM", "Registration and check-in"],
                  ["10:30 to 11:00 AM", "Inauguration"],
                  ["11:00 AM", "Hacking begins"],
                  ["12:00 PM", "First judging and feedback round"],
                  ["1:00 to 1:45 PM", "Lunch"],
                  ["4:00 PM", "Hacking ends and submissions close"],
                  ["4:00 to 5:00 PM", "Final judging"],
                  ["5:00 PM onwards", "Closing ceremony and prizes"],
                ]}
              />
              <p className="rb-note">Timings are provisional. Follow announcements at the venue and on Discord.</p>
            </Sec>

            <Sec id="bring" title="What to bring">
              <Checklist
                must={[
                  ["Extension board: at least one per team,", "with a long cord and several sockets"],
                  ["Laptop and charger,", "one set per person"],
                  ["Phone and charger"],
                  ["Photo ID", "(college ID or government ID)"],
                  ["Your Luma confirmation,", "open on your phone"],
                  ["Mobile data with hotspot,", "as a backup to venue Wi-Fi"],
                ]}
                nice={[["A recorded backup of your demo"], ["Notebook and pen"], ["Refillable water bottle and light snacks"], ["A light jacket"], ["Any personal medicines"]]}
              />
              <p className="rb-callout">
                <b>Lunch is provided free.</b> If you have an allergy or dietary need, tell an organizer before the event.
              </p>
              <h3>Leave at home</h3>
              <List className="rb-no" items={["Alcohol, tobacco, vapes and drugs", "Weapons or anything hazardous", "Valuables you do not need"]} />
            </Sec>

            <div className="rb-part">
              <span className="rb-rule-tag">On the day</span>
              <h2>Rules and regulations</h2>
              <p>
                The full rules are in the <Link href={site.rulebookUrl} className="rb-link">rule book</Link>. Organizer decisions are final.
              </p>
            </div>

            <Sec id="entry" title="Entry and teams">
              <Rules
                items={[
                  <>Only shortlisted participants marked <b>&ldquo;Going&rdquo; on Luma</b> may enter the hack area.</>,
                  "Teams have 1 or 2 members, and each person can be in only one team.",
                  "Team changes need organizer approval.",
                  "Keep your ID card visible while you are at the venue.",
                ]}
              />
            </Sec>

            <Sec id="building" title="Building">
              <Rules
                items={[
                  <><b>Geniffy is mandatory.</b> Your product must use it as the memory layer in its core flow, and your coding agent must be connected to it over MCP.</>,
                  "Continue the project you were shortlisted for. The final day is for improving it.",
                  "Open-source libraries, templates and AI tools are allowed.",
                  "Disclose any work made before the buildathon in your README. Judges score only what was built during the event.",
                  <>Never commit API keys or other secrets. Use environment variables and include a <code className="rb-inline">.env.example</code>.</>,
                  "Use synthetic data or your own. Do not upload other people’s personal, medical or financial data.",
                ]}
              />
            </Sec>

            <Sec id="submission" title="Submission and demo">
              <Rules
                items={[
                  <>Push your final code to your public repo before <b>4:00 PM</b>. Late submissions are not accepted.</>,
                  "Your README must explain how to run the project and where Geniffy is used, with links to the files.",
                  "Demos must be live. A backup video is allowed only if the venue internet fails.",
                  "Show memory working across sessions. Judges may ask you to restart the app or add a new memory.",
                ]}
              />
            </Sec>

            <Sec id="venue" title="At the venue">
              <Rules
                items={[
                  "Do not tamper with the venue’s wiring, sockets or network equipment.",
                  "Do not plug one extension board into another.",
                  "Look after your own belongings and keep your table clean.",
                  "Stay in the event areas and follow instructions from organizers and campus staff.",
                  "Smoking, alcohol and drugs are not allowed.",
                ]}
              />
            </Sec>

            <Sec id="conduct" title="Code of conduct">
              <Rules
                items={[
                  "Treat every participant, mentor, judge and volunteer with respect.",
                  "Harassment, discrimination and offensive content are not tolerated, in person, online or in projects.",
                  "Report any problem to an organizer immediately.",
                ]}
              />
            </Sec>

            <Sec id="disqualification" title="Disqualification">
              <p>A team may be disqualified for:</p>
              <List
                className="rb-no"
                items={[
                  "No working Geniffy integration, or using it only for show",
                  "Faking the memory demo",
                  "Committing other people’s keys or misusing someone else’s account",
                  "Missing the submission deadline",
                  "Harassment or breaking the code of conduct",
                ]}
              />
              <p className="rb-note">Organizer decisions are final.</p>
            </Sec>

            <Sec id="judging" title="How you will be judged">
              <Pair
                head={["Criterion", "Weight"]}
                rows={[
                  ["Geniffy depth", "30%"],
                  ["Technical execution", "20%"],
                  ["Problem and impact", "20%"],
                  ["Memory moment and demo", "15%"],
                  ["UX and creativity", "15%"],
                ]}
              />
            </Sec>

            <Sec id="tips" title="Making the most of the day">
              <List
                items={[
                  <>Hack time is <b>11:00 AM to 4:00 PM</b>, including lunch. Pick two or three improvements, not ten.</>,
                  <>Have something working to show at the <b>12:00 PM</b> feedback round.</>,
                  <>Stop adding features by <b>3:00 PM</b>. Use the last hour to test, push and rehearse.</>,
                  "Practise your demo at least twice, including the moment where the app remembers something.",
                ]}
              />
            </Sec>

            <Sec id="help" title="Help and contacts">
              <People />
              <nav className="ps-res" aria-label="Useful links">
                {LINKS.map((l) => (
                  <Link key={l.href} href={l.href} className="ps-res-btn" data-res={l.tone}>
                    <i className="ps-res-icon" data-res={l.tone} aria-hidden>
                      {l.icon}
                    </i>
                    {l.label}
                  </Link>
                ))}
              </nav>
            </Sec>

            <div className="rb-help">
              <div>
                <b>Questions before the day?</b>
                <p>Ask in the Studio1 Discord. Announcements go there too.</p>
              </div>
              <ExternalLink href={site.discordUrl} className="btn btn-discord btn-icon">
                <DiscordLogo />
                Join our Discord
              </ExternalLink>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

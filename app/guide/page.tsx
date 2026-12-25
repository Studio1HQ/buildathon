import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "../rulebook/rulebook.css";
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
  alternates: { canonical: "/guide" },
  openGraph: { url: "/guide", title: "Grand Finale hacker guide | Buildathon 2026 by Studio1" },
};

const EVENT_URL = "https://luma.com/0tkf2fki";
const MAP = "/venue/how-to-reach-rerf.webp";
const PEOPLE = [
  { name: "Shovan", shown: "+91 96799 70826", tel: "+919679970826" },
  { name: "Alokesh", shown: "+91 79085 68867", tel: "+917908568867" },
];

const GROUPS: RbGroup[] = [
  { title: "Get there", items: [["reach", "How to reach"], ["agenda", "Agenda"], ["bring", "What to bring"]] },
  { title: "Rules", items: [["entry", "Entry and teams"], ["building", "Building"], ["submission", "Submission and demo"], ["venue", "At the venue"], ["conduct", "Code of conduct"], ["disqualification", "Disqualification"]] },
  { title: "Do well", items: [["judging", "How you are judged"], ["tips", "Making the most of it"]] },
  { title: "Help", items: [["help", "Help and contacts"]] },
];
const TOC = GROUPS.flatMap((g) => g.items);

const Sec = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="rb-sec">
    <h2>{title}</h2>
    {children}
  </section>
);
const Rules = ({ items }: { items: ReactNode[] }) => (
  <ol className="gd-rules">
    {items.map((r, i) => (
      <li key={i}>{r}</li>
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

      <main className="rb">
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
            <ExternalLink href={site.venue.mapsUrl} className="btn btn-dark">
              Open in Google Maps
            </ExternalLink>
          </div>
        </header>

        <div className="rb-body">
          <RbSideNav groups={GROUPS} label="Hacker guide sections" />
          <div className="rb-main">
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
              <p className="rb-callout rb-callout-warn">
                <b>Emergency:</b> call <a href="tel:112" className="rb-link">112</a>, then call Shovan or Alokesh, or tell the nearest organizer.
              </p>
              <ul className="rb-res">
                <li>
                  <ExternalLink href={EVENT_URL} className="rb-link">luma.com/0tkf2fki</ExternalLink>
                  <span>Event page</span>
                </li>
                <li>
                  <a href="mailto:community@studio1hq.com" className="rb-link">community@studio1hq.com</a>
                  <span>Email</span>
                </li>
                <li>
                  <Link href={site.rulebookUrl} className="rb-link">Studio1 Buildathon Rulebook</Link>
                  <span>Full rules</span>
                </li>
                <li>
                  <Link href={`${site.rulebookUrl}#what`} className="rb-link">Build with Geniffy</Link>
                  <span>Geniffy setup</span>
                </li>
              </ul>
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

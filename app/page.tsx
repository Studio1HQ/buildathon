import Link from "next/link";
import { Icon } from "@/components/ui/compose-icons";
import { Faq, Nav, Reveal } from "@/components/Interactive";
import { Wordmark } from "@/components/Logo";
import { ExternalLink, Footer, SectionHead, SideVox } from "@/components/Site";
import { DiscordLogo } from "@/components/DiscordLogo";
import { Voxel, sprites } from "@/components/Voxel";
import {
  agenda,
  facts,
  faq,
  judges,
  mentors,
  nav,
  site,
  sponsorCta,
  sponsors,
  tierLabel,
  timeline,
  type Person,
} from "@/lib/content";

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

function People({ list }: { list: Person[] }) {
  return (
    <div className="people stagger">
      {list.map((p, i) => (
        <div key={i} className="person">
          <span className="avatar">
            <Voxel sprite={sprites.question} />
          </span>
          <p className="person-name">{p.name}</p>
          <p className="person-role">{p.role}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Reveal />
      <Nav links={nav} cta={site.primaryCta} />

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          {floaters.map(([s, c]) => (
            <div
              key={c}
              className={`floater ${c}`}
              data-parallax={c.length % 2 ? "0.12" : "-0.08"}
              aria-hidden
            >
              <Voxel sprite={sprites[s]} />
            </div>
          ))}

          <div className="hero-center">
            <h1 className="sr-only">Buildathon by Studio1</h1>
            <Wordmark date={site.dateDisplay} />
            <p className="hero-intro">{site.intro}</p>
            <div className="ctas">
              <ExternalLink href={site.registerUrl} className="btn btn-blue">
                Register now
              </ExternalLink>
              <Link href={site.rulebookUrl} className="btn btn-soft btn-icon">
                <Icon name="book" size={18} strokeWidth={1.75} />
                Read the rule book
              </Link>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section reveal">
          <SideVox
            name="rainbow"
            side="left"
            top="90px"
            size={130}
            tilt={-12}
          />
          <SectionHead
            tag="About"
            title="Hack online. Bui[l]d it live."
            icon="smiley"
          />
          <div className="facts stagger">
            {facts.map((f) => (
              <div key={f.k} className="fact">
                <Voxel
                  sprite={sprites[f.icon as SpriteName]}
                  className="fact-vox"
                />
                <span className="fact-v">{f.v}</span>
                <span className="fact-k">{f.k}</span>
              </div>
            ))}
          </div>
          <p className="provisional">{site.provisional}</p>
        </section>

        {/* HOW IT WORKS */}
        <section id="format" className="section reveal">
          <SideVox
            name="cursor"
            side="right"
            top="130px"
            size={80}
            tilt={-14}
          />
          <SectionHead tag="Format" title="T[h]ree stages" icon="gear" />
          <div className="agenda stagger">
            {agenda.map((a, i) => (
              <article key={a.title} className="day">
                <span className="day-step px-text">0{i + 1}</span>
                <Voxel
                  sprite={sprites[a.icon as SpriteName]}
                  className="day-vox"
                />
                <h3>{a.title}</h3>
                <p className="day-date">{a.date}</p>
                <ul>
                  {a.items.map(([k, v]) => (
                    <li key={k}>
                      <span className="px-text">{k}</span>
                      {v}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* TIMELINE */}
        <section id="timeline" className="section reveal">
          <SideVox name="star" side="left" top="90px" size={100} tilt={-10} />
          <SectionHead tag="Timeline" title="Key d[a]tes" icon="calendar" />
          <ol className="timeline stagger">
            {timeline.map((t, i) => (
              <li
                key={t.title}
                className={i === timeline.length - 1 ? "last" : ""}
              >
                <Voxel
                  sprite={sprites[t.icon as SpriteName]}
                  className="t-vox"
                />
                <span className="t-date">{t.date}</span>
                <span className="t-title">{t.title}</span>
              </li>
            ))}
          </ol>
          <p className="provisional">{site.provisional}</p>
        </section>

        {/* RULE BOOK */}
        <section className="section reveal">
          <div className="banner">
            <Voxel sprite={sprites.book} className="banner-vox" />
            <div className="banner-text">
              <h3>The rule book</h3>
              <p>
                The one rule, the Geniffy quickstart, agent prompts and the
                submission checklist.
              </p>
            </div>
            <Link href={site.rulebookUrl} className="btn btn-blue btn-icon">
              <Icon name="book" size={18} strokeWidth={1.75} />
              Open the rule book
            </Link>
          </div>
        </section>

        {/* JUDGES + MENTORS */}
        <section id="judges" className="section reveal">
          <SideVox name="bulb" side="left" top="90px" size={90} tilt={-8} />
          <SectionHead tag="Jury" title="Ju[d]ges & mentors" icon="question" />
          <People list={[...judges, ...mentors]} />
        </section>

        {/* SPONSORS */}
        <section id="sponsors" className="section reveal">
          <SideVox name="gear" side="right" top="130px" size={130} tilt={14} />
          <SectionHead tag="Sponsors" title="Bac[k]ed by" icon="heart" />
          {[
            sponsors.filter((s) => s.tier !== "community"),
            sponsors.filter((s) => s.tier === "community"),
          ].map((group, gi) => (
            <div key={gi} className="backers stagger">
              {group.map((s) => {
                const inner = (
                  <>
                    <span className="backer-logo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {s.logo ? (
                        <img
                          src={s.logo}
                          alt={s.name}
                          data-name={s.name.toLowerCase()}
                          draggable={false}
                        />
                      ) : (
                        <span className="sponsor-name">{s.name}</span>
                      )}
                    </span>
                    <p className={`backer-tier backer-${s.tier}`}>
                      {tierLabel[s.tier]}
                    </p>
                  </>
                );
                return s.href ? (
                  <ExternalLink
                    key={s.name}
                    href={s.href}
                    className="backer"
                    aria-label={s.name}
                  >
                    {inner}
                  </ExternalLink>
                ) : (
                  <div key={s.name} className="backer">
                    {inner}
                  </div>
                );
              })}
            </div>
          ))}
          <div className="cta-cards stagger">
            <Link href={sponsorCta.href} className="cta-card">
              <Voxel sprite={sprites.heart} className="cta-vox" />
              <span className="cta-text">
                <strong>Become a sponsor</strong>
                <span>Support open source builders</span>
              </span>
              <span className="cta-arrow" aria-hidden>
                →
              </span>
            </Link>
            <Link href="/community-partners" className="cta-card">
              <Voxel sprite={sprites.star} className="cta-vox" />
              <span className="cta-text">
                <strong>Become a community partner</strong>
                <span>Bring your community along</span>
              </span>
              <span className="cta-arrow" aria-hidden>
                →
              </span>
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section reveal">
          <SideVox
            name="picture"
            side="left"
            top="90px"
            size={130}
            tilt={-14}
          />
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
          <h2>
            Ready to bui<span className="px-letter">l</span>d?
          </h2>
          <p className="final-sub">
            Register your team, then say hello on Discord.
          </p>
          <div className="ctas">
            <ExternalLink href={site.registerUrl} className="btn btn-blue">
              Register now
            </ExternalLink>
            <ExternalLink
              href={site.discordUrl}
              className="btn btn-discord btn-icon"
            >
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

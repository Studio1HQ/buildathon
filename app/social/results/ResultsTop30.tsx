// Results carousel, Top 30 update (1080 x 1350), on the carousel's indigo frame:
//   ?asset=results-notice   02  The Top 25 is now the Top 30: the clipped paper note from the "Submissions closed" post (cp-* in globals.css)
//   ?asset=results-top30    03  The top 30 teams in the glass panel

import { Frame, LINK } from "./ResultsSet";

const TEAMS = [
  "Virtual Valley", "ZenCoders", "TensorForge", "Sentinels", "Vajraa", "void catalyst", "Rayozzz", "Qubits", "noKomments!!", "Geeks",
  "Singularity", "Cyber Saiyans", "DangerX", "Team RavenX", "Team Android", "Team Nova", "Byte Me", "Dr. Doom", "khela sesh", "Hell Code",
  "AloneX", "Nobody", "Twilight", "AI avengers", "Nexa", "Outcasts", "Fantastic 2", "JUJUTSU", "PARALLAX", "Pramanick",
];

const WIRE = "M24 150V44a10 10 0 0 1 20 0v118a18 18 0 0 1-36 0V32a24 24 0 0 1 48 0v112";

/** 02: the notice. */
export function ResultsNotice() {
  return (
    <Frame className="rxv-notice">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@900&family=Poppins:wght@400;500;600;700&display=swap');`}</style>
      <div className="cp-note">
        <p className="cp-were">
          Top 25 is now
          <svg viewBox="0 0 300 90" aria-hidden preserveAspectRatio="none">
            <path d="M60 20C130 6 262 8 288 40c22 30-90 46-158 46C60 86 8 72 10 46 12 22 70 12 150 10c40-1 80 2 110 8" fill="none" stroke="#2f8cff" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </p>
        <p className="cp-big">TOP 30</p>
        <p className="cp-date">
          RESULTS OUT
          <br />
          23/12/2026
        </p>
        <p className="cp-body">
          Due to an <b className="cp-hl">overwhelming response</b>, the final now has{" "}
          <b>30 teams</b> instead of 25.
        </p>
        <p className="cp-body">
          <b>Congratulations</b> to every team that made it to the live round. Swipe to see the <b>Top 30</b>.
        </p>
      </div>
      <svg className="cp-clip" viewBox="0 0 64 200" aria-hidden>
        <defs>
          <linearGradient id="t30Wire" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7c848e" />
            <stop offset="0.35" stopColor="#f5f7f9" />
            <stop offset="0.55" stopColor="#b9c0c8" />
            <stop offset="0.8" stopColor="#eef1f4" />
            <stop offset="1" stopColor="#6f7782" />
          </linearGradient>
        </defs>
        <path d={WIRE} fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="5.5" strokeLinecap="round" transform="translate(2.5 4)" />
        <path d={WIRE} fill="none" stroke="url(#t30Wire)" strokeWidth="5.5" strokeLinecap="round" />
        <path d={WIRE} fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity="0.75" transform="translate(-1 -0.5)" />
      </svg>
      <p className="cp-link">{LINK}</p>
    </Frame>
  );
}

/** 03: the top 30 in two columns. */
export function ResultsTop30() {
  return (
    <Frame className="rxv-teams">
      <p className="ms-meet">
        Results <i aria-hidden />
      </p>
      <h1 className="ms-tier">Top 30 teams</h1>
      <section className="rxv-panel">
        {[TEAMS.slice(0, 15), TEAMS.slice(15)].map((col, c) => (
          <ol key={c} className="rxv-col" start={c * 15 + 1}>
            {col.map((t, i) => {
              const rank = c * 15 + i + 1;
              return (
                <li key={t} className={rank <= 3 ? "is-top" : undefined}>
                  <span className="rxv-rank">{String(rank).padStart(2, "0")}</span>
                  <span className="rxv-team">{t}</span>
                </li>
              );
            })}
          </ol>
        ))}
      </section>
      <p className="rxv-foot">
        Full scores at <b>{LINK}</b>
      </p>
    </Frame>
  );
}

import { Px, Wordmark } from "@/components/Logo";
import "./id-form.css";

/** A blank head-and-shoulders, standing in for the photo each participant uploads. */
const Person = () => (
  <svg viewBox="0 0 200 220" className="idb-person" aria-hidden>
    <path d="M4 220c0-52 34-78 72-84 8 14 40 14 48 0 38 6 72 32 72 84z" fill="#10240f" />
    <path d="M78 112h44v30c-8 14-36 14-44 0z" fill="#1d3a1a" />
    <ellipse cx="100" cy="76" rx="42" ry="52" fill="#1d3a1a" />
    <path d="M56 78C50 32 74 12 102 12c32 0 50 24 42 66-4-20-12-30-22-34-20 10-46 8-56 4-6 8-9 18-10 30z" fill="#10240f" />
  </svg>
);

/** Google Forms header for the participant ID card photo form, 1600 x 400 (/brand?asset=idform). */
export function IdFormBanner() {
  return (
    <div className="brand idb">
      <svg className="idb-lines" viewBox="0 0 1600 400" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} d={`M-20 ${i * 44 - 120}C260 ${i * 40 - 210} 420 ${i * 46 + 60} 760 ${i * 40 - 70}S1320 ${i * 50 - 190} 1620 ${i * 42 - 40}`} />
        ))}
      </svg>

      <div className="idb-copy">
        <Wordmark size="small" />
        <h1>
          Partici<Px>p</Px>ant ID car<Px>d</Px>
        </h1>
        <p>Upload your photo for your event pass</p>
      </div>

      <div className="idb-shot">
        <Person />
        <i /><i /><i /><i />
      </div>
      <svg className="idb-arrow" viewBox="0 0 90 60" aria-hidden>
        <path d="M6 40C24 14 52 12 78 30M62 12l17 19-25 7" />
      </svg>

      <div className="idb-card">
        <span className="idb-slot" />
        <span className="idb-role">Participant</span>
        <Person />
        <span className="idb-field f1"><small>NAME</small>YOUR NAME</span>
        <span className="idb-field f2"><small>TEAM</small>YOUR TEAM</span>
      </div>
    </div>
  );
}

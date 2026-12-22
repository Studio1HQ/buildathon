"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ID_PATTERN, KIND_LABEL, certificates, byRank, emailKey, eventOf, type IssuedCert } from "@/lib/certificates";

/** Find a certificate by the email used to register, or by its certificate ID. The email is hashed
 *  in the browser and compared with the stored hashes: it is never sent anywhere. */
export function CertLookup() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [found, setFound] = useState<IssuedCert[] | null>(null);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const v = q.trim();
    setError("");
    setFound(null);
    if (!v) return;
    if (ID_PATTERN.test(v)) {
      const c = certificates.find((x) => x.id.toLowerCase() === v.toLowerCase());
      if (c) router.push(`/certificate/${c.id}`);
      else setError("No certificate has this ID. Check it against the one printed on your certificate.");
      return;
    }
    if (!v.includes("@")) {
      setError("Enter the email address you registered with, or a certificate ID like S1-2026-0001.");
      return;
    }
    setBusy(true);
    const key = await emailKey(v);
    const mine = certificates.filter((c) => c.e === key).sort(byRank);
    setBusy(false);
    if (mine.length === 1) router.push(`/certificate/${mine[0].id}`);
    else if (mine.length > 1) setFound(mine);
    else setError("We couldn't find a certificate for this email. Use the address you registered for Buildathon 2026 with.");
  };

  return (
    <div className="cl-card">
      <form className="cl-form" onSubmit={submit}>
        <label className="cl-label" htmlFor="cl-q">
          Registered email or certificate ID
        </label>
        <div className="cl-row">
          <input
            id="cl-q"
            className="cl-input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
          />
          <button type="submit" className="btn btn-dark" disabled={busy}>
            {busy ? "Searching…" : "Find certificate"}
          </button>
        </div>
      </form>
      {error && <p className="cl-error">{error}</p>}
      {found && <CertPicker certs={found} onClose={() => setFound(null)} onPick={(id) => router.push(`/certificate/${id}`)} />}
      <p className="cl-note">Your email stays on this device: it is checked in your browser and never sent or stored.</p>
    </div>
  );
}

/** Shown when one email has more than one certificate (a returning Studio1 participant, or more
 *  than one award): the person picks which one to open. */
function CertPicker({ certs, onClose, onPick }: { certs: IssuedCert[]; onClose: () => void; onPick: (id: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className="cp"
      aria-labelledby="cp-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}
    >
      <div className="cp-box">
        <button type="button" className="cp-x" aria-label="Close" onClick={() => ref.current?.close()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <h2 id="cp-title">Which certificate do you want to see?</h2>
        <p className="cp-sub">
          {certs[0].name}, this email has {certs.length} certificates from Studio1.
        </p>
        <div className="cp-list">
          {certs.map((c) => (
            <button type="button" key={c.id} className="cp-item" onClick={() => onPick(c.id)}>
              <span className="cp-ev">{eventOf(c).name}</span>
              <b>{KIND_LABEL[c.kind]}</b>
              <span className="cp-meta">{c.id} · Issued {c.issued}</span>
              <svg className="cp-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}

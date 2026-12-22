"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ID_PATTERN, KIND_LABEL, certificates, emailKey, type IssuedCert } from "@/lib/certificates";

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
    const mine = certificates.filter((c) => c.e === key);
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
      {found && (
        <ul className="cl-list">
          {found.map((c) => (
            <li key={c.id}>
              <Link href={`/certificate/${c.id}`}>
                <b>{KIND_LABEL[c.kind]}</b>
                <span>
                  {c.name} · {c.id}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="cl-note">Your email stays on this device: it is checked in your browser and never sent or stored.</p>
    </div>
  );
}

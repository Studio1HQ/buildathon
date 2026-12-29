"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import { DEFAULT_EVENT, KIND_LABEL, KINDS, certificates, emailKey, tidyName, type CertKind, type IssuedCert } from "@/lib/certificates";

/** RFC 4180 CSV: quoted fields, doubled quotes, commas and line breaks inside quotes. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const t = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (quoted) {
      if (ch === '"' && t[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && t[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f.trim())) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((f) => f.trim())) rows.push(row);
  return rows;
}

/** Google Forms timestamps: "10/12/2026 21:03:06" (day first). Unknown formats sort last, in file order. */
function stamp(s: string) {
  const m = s.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (!m) return Number.MAX_SAFE_INTEGER;
  const [, d, mo, y, h, mi, se] = m;
  return Date.UTC(+y, +mo - 1, +d, +h, +mi, +(se ?? 0));
}

const clean = (h: string) => h.replace(/\s+/g, " ").trim();

type Result = { list: IssuedCert[]; added: IssuedCert[]; already: number; dupes: number; skipped: number; rows: number };

export function CertGenerator() {
  const [event, setEvent] = useState(true);
  const [fileName, setFileName] = useState("");
  const [table, setTable] = useState<string[][] | null>(null);
  const [nameCol, setNameCol] = useState(-1);
  const [emailCol, setEmailCol] = useState(-1);
  const [kind, setKind] = useState<CertKind>("participant");
  const [issued, setIssued] = useState("26 December 2026");
  const [keep, setKeep] = useState(true);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);

  const header = useMemo(() => (table ? table[0].map(clean) : []), [table]);
  const timeCol = header.findIndex((h) => /^timestamp$/i.test(h));

  const load = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const rows = parseCsv(await f.text());
    const h = (rows[0] ?? []).map(clean);
    setFileName(f.name);
    setTable(rows);
    setResult(null);
    // Best guesses: "Full Name" / "Name", and the person's own email (not a team leader's).
    const n = h.findIndex((x) => /^(full )?name$/i.test(x));
    setNameCol(n >= 0 ? n : h.findIndex((x) => /name/i.test(x) && !/team|leader|college|organi/i.test(x)));
    const em = h.findIndex((x) => /^e-?mail( address)?$/i.test(x));
    setEmailCol(em >= 0 ? em : h.findIndex((x) => /e-?mail/i.test(x) && !/leader/i.test(x)));
  };

  const run = async () => {
    if (!table || nameCol < 0 || emailCol < 0) return;
    setBusy(true);
    const body = table.slice(1).map((r, i) => ({ r, i }));
    if (timeCol >= 0) body.sort((a, b) => stamp(a.r[timeCol] ?? "") - stamp(b.r[timeCol] ?? "") || a.i - b.i);

    // One certificate per email: the first row fixes the order, the latest row the spelling of the name.
    const people = new Map<string, string>();
    let skipped = 0;
    let dupes = 0;
    for (const { r } of body) {
      const name = tidyName(r[nameCol] ?? "");
      const email = (r[emailCol] ?? "").trim().toLowerCase();
      if (!name || !email.includes("@")) { skipped++; continue; }
      if (people.has(email)) dupes++;
      people.set(email, name);
    }

    const base = keep ? certificates : [];
    const issuedKeys = new Set(base.filter((c) => c.kind === kind && (c.event ?? DEFAULT_EVENT) === DEFAULT_EVENT).map((c) => c.e));
    let next = base.reduce((m, c) => Math.max(m, +c.id.slice(-4)), 0);
    const added: IssuedCert[] = [];
    let already = 0;
    for (const [email, name] of people) {
      const e = await emailKey(email);
      if (issuedKeys.has(e)) { already++; continue; }
      issuedKeys.add(e);
      next++;
      added.push({ id: `S1-2026-${String(next).padStart(4, "0")}`, name, kind, issued: issued.trim(), e, event: DEFAULT_EVENT });
    }
    setResult({ list: [...base, ...added], added, already, dupes, skipped, rows: body.length });
    setBusy(false);
  };

  const download = () => {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result.list, null, 0).replace(/},{/g, "},\n{")], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "certificates.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const ready = event && table && nameCol >= 0 && emailCol >= 0 && issued.trim();

  return (
    <div className="cg">
      <ol className="cg-steps">
        <li className="cg-step">
          <h2>1. Event</h2>
          <label className="cg-check">
            <input type="checkbox" checked={event} onChange={(e) => setEvent(e.target.checked)} />
            <span>
              <b>Buildathon 2026</b> by Studio1 · 12–26 December 2026
            </span>
          </label>
        </li>

        <li className="cg-step">
          <h2>2. Upload the CSV</h2>
          <label className="cg-drop">
            <input type="file" accept=".csv,text/csv" onChange={load} />
            <span>{fileName ? <b>{fileName}</b> : "Choose a CSV file (registration form responses, or a results sheet)"}</span>
            {table && <em>{table.length - 1} rows</em>}
          </label>
          {table && (
            <div className="cg-cols">
              <label>
                Name column
                <select value={nameCol} onChange={(e) => setNameCol(+e.target.value)}>
                  <option value={-1}>Choose…</option>
                  {header.map((h, i) => <option key={i} value={i}>{h || `Column ${i + 1}`}</option>)}
                </select>
              </label>
              <label>
                Email column
                <select value={emailCol} onChange={(e) => setEmailCol(+e.target.value)}>
                  <option value={-1}>Choose…</option>
                  {header.map((h, i) => <option key={i} value={i}>{h || `Column ${i + 1}`}</option>)}
                </select>
              </label>
            </div>
          )}
        </li>

        <li className="cg-step">
          <h2>3. Certificate</h2>
          <div className="cg-kinds" role="radiogroup" aria-label="Certificate type">
            {[...KINDS].reverse().map((k) => (
              <label key={k} className={kind === k ? "on" : ""}>
                <input type="radio" name="kind" checked={kind === k} onChange={() => setKind(k)} />
                {KIND_LABEL[k]}
              </label>
            ))}
          </div>
          <p className="cg-soon">Run this once per type: everyone registered gets Participation; upload the Top 30 sheet for Top 30, and the winners for 1st, 2nd and 3rd. A person can hold several, and the find page asks which one to open.</p>
          <div className="cg-cols">
            <label>
              Date of issue
              <input value={issued} onChange={(e) => setIssued(e.target.value)} />
            </label>
            <label className="cg-check cg-keep">
              <input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} />
              <span>Keep the {certificates.length} certificates already issued (their IDs and QR codes stay the same)</span>
            </label>
          </div>
        </li>
      </ol>

      <button type="button" className="btn btn-dark cg-go" disabled={!ready || busy} onClick={run}>
        {busy ? "Generating…" : "Generate certificates"}
      </button>

      {result && (
        <section className="cg-result">
          <div className="cg-stats">
            <p><b>{result.added.length}</b> new certificates</p>
            <p><b>{result.already}</b> already had one</p>
            <p><b>{result.dupes}</b> repeat rows merged</p>
            <p><b>{result.skipped}</b> rows skipped (no name or email)</p>
            <p><b>{result.list.length}</b> certificates in total</p>
          </div>
          <button type="button" className="btn btn-blue" onClick={download}>
            Download certificates.json
          </button>
          <p className="cg-how">
            Replace <code>lib/certificates.json</code> in the website with this file and deploy. Each person&apos;s certificate
            then opens at <code>/certificate/&lt;ID&gt;</code> (the QR on the certificate), and they can find it on{" "}
            <code>/certificate</code> with their email. Emails are not saved in the file, only a one-way hash.
          </p>
          {result.added.length > 0 && (
            <table className="cg-table">
              <thead>
                <tr><th>ID</th><th>Name</th><th>Certificate</th></tr>
              </thead>
              <tbody>
                {result.added.slice(0, 25).map((c) => (
                  <tr key={c.id}><td>{c.id}</td><td>{c.name}</td><td>{KIND_LABEL[c.kind]}</td></tr>
                ))}
              </tbody>
            </table>
          )}
          {result.added.length > 25 && <p className="cg-more">and {result.added.length - 25} more</p>}
        </section>
      )}
    </div>
  );
}

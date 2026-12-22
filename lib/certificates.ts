// Issued Buildathon 2026 certificates. The list lives in certificates.json and is made on
// /certificate/generate from a registration (or results) CSV. Emails are never stored: each entry
// keeps only `e`, the first 20 hex characters of SHA-256(email, trimmed and lower-cased), so the
// lookup page can match an email typed by its owner without publishing anyone's address.
import data from "./certificates.json";

export type CertKind = "participant" | "top25" | "winner-1" | "winner-2" | "winner-3";
export type IssuedCert = { id: string; name: string; kind: CertKind; issued: string; e: string };

export const certificates = data as IssuedCert[];

export const CERT_BASE = "https://www.buildathon.studio1hq.com/certificate";
export const certUrl = (id: string) => `${CERT_BASE}/${id}`;

export const KIND_LABEL: Record<CertKind, string> = {
  participant: "Certificate of Participation",
  top25: "Certificate of Achievement · Top 25",
  "winner-1": "Certificate of Excellence · 1st place",
  "winner-2": "Certificate of Excellence · 2nd place",
  "winner-3": "Certificate of Excellence · 3rd place",
};

/** Certificate IDs look like S1-2026-0001. */
export const ID_PATTERN = /^S1-2026-\d{4}$/i;

export const findCert = (id: string) => certificates.find((c) => c.id.toLowerCase() === id.toLowerCase());

/** SHA-256 of the normalised email, first 20 hex characters (runs in the browser). */
export async function emailKey(email: string) {
  const bytes = new TextEncoder().encode(email.trim().toLowerCase());
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 20);
}

/** "sayan PAUL " -> "Sayan Paul"; names already in mixed case are kept as written. */
export function tidyName(raw: string) {
  const s = raw.replace(/\s+/g, " ").trim();
  if (!s) return s;
  const mixed = s !== s.toLowerCase() && s !== s.toUpperCase();
  if (mixed) return s;
  return s.toLowerCase().replace(/(^|[\s.'-])(\p{L})/gu, (_m, sep: string, ch: string) => sep + ch.toUpperCase());
}

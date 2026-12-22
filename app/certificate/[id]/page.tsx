import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../certificate-page.css";
import { Nav } from "@/components/Interactive";
import { Footer } from "@/components/Site";
import { nav, site } from "@/lib/content";
import { CertParticipantContour } from "@/app/social/certificate/Certificates";
import { KIND_LABEL, certUrl, eventOf, certificates, findCert } from "@/lib/certificates";
import { CertActions } from "../CertActions";

// One page per issued certificate, built at deploy time. The QR on each certificate opens its page.
export const dynamicParams = false;
export function generateStaticParams() {
  return certificates.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const c = findCert(id);
  if (!c) return { title: "Certificate not found" };
  return {
    title: `${c.name} · ${KIND_LABEL[c.kind]}`,
    description: `Verified Buildathon 2026 certificate issued by Studio1 to ${c.name}. Certificate ID ${c.id}.`,
    alternates: { canonical: `/certificate/${c.id}` },
    // Verification pages carry a person's name: reachable by link and QR, kept out of search results.
    robots: { index: false, follow: false },
  };
}

export default async function CertificatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = findCert(id);
  if (!c) notFound();
  const url = certUrl(c.id);

  return (
    <>
      <Nav links={nav} cta={site.primaryCta} />
      <main className="cv-page">
        <section className="cv-head">
          <span className="cv-verified">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 2.5l2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.9-2.5-1.7 1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2z" />
              <path d="M8.5 12.2l2.4 2.4 4.6-4.9" />
            </svg>
            Verified certificate
          </span>
          <h1 className="cv-name">{c.name}</h1>
          <p className="cv-kind">
            {KIND_LABEL[c.kind]} · {eventOf(c).name} by {eventOf(c).by}
          </p>
          <dl className="cv-meta">
            <div>
              <dt>Certificate ID</dt>
              <dd>{c.id}</dd>
            </div>
            <div>
              <dt>Issued on</dt>
              <dd>{c.issued}</dd>
            </div>
            <div>
              <dt>Issued by</dt>
              <dd>Studio1</dd>
            </div>
          </dl>
        </section>

        <div className="cv-sheet">
          <CertParticipantContour cert={{ name: c.name, id: c.id, issued: c.issued, url }} sharp kind={c.kind} />
        </div>

        <CertActions id={c.id} kind={c.kind} url={url} />

        <p className="cv-foot">
          Looking for another certificate? <Link href="/certificate">Find it with your email</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}

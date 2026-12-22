import type { Metadata } from "next";
import "./certificate-page.css";
import { Nav } from "@/components/Interactive";
import { Footer, PixelTitle } from "@/components/Site";
import { nav, site } from "@/lib/content";
import { CertLookup } from "./CertLookup";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Find, verify and download your Buildathon 2026 certificate from Studio1.",
  alternates: { canonical: "/certificate" },
};

export default function CertificatesPage() {
  return (
    <>
      <Nav links={nav} cta={site.primaryCta} />
      <main className="cv-page cl-page">
        <section className="cl-hero">
          <h1 className="page-title">
            <PixelTitle text="Certifi[c]ates" />
          </h1>
          <p className="cl-intro">
            Everyone who registered for Buildathon 2026 has a certificate. Enter the email you registered with to view,
            verify and download yours.
          </p>
        </section>
        <CertLookup />
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import "../certificate-page.css";
import { CertGenerator } from "./CertGenerator";

// Organiser tool, not linked from the site: turns a CSV into the certificate list (lib/certificates.json).
// Everything happens in the browser; the CSV is never uploaded.
export const metadata: Metadata = {
  title: "Generate certificates",
  robots: { index: false, follow: false },
};

export default function GeneratePage() {
  return (
    <main className="cv-page cg-page">
      <h1 className="cg-title">Generate certificates</h1>
      <p className="cg-intro">
        Upload a CSV of people, choose the certificate, and download the updated certificate list for the website. The file
        is read in your browser and never uploaded.
      </p>
      <CertGenerator />
    </main>
  );
}

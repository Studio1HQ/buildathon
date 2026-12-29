import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

// Any address under /buildathon-2026 that does not exist shows the Buildathon's own 404 (../../not-found.tsx).
export default function Missing() {
  notFound();
}

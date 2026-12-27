import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: { absolute: "Page not found | New Year's Hack 2027" }, robots: { index: false } };

// Any address under /hack2 that does not exist shows the hack's own 404 (../not-found.tsx).
export default function Missing() {
  notFound();
}

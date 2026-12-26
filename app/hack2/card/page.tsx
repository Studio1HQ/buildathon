import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { abs } from "@/lib/seo";
import { inter, mono } from "../../newyearhack/fonts";
import { Year } from "../Year";
import { Maker } from "./Maker";
import "../../newyearhack/nyh.css";
import "../hack2.css";
import "./card.css";

const TITLE = "Make your New Year's Hack 2027 card", ABOUT = "Make your participant card for New Year's Hack 2027 by Studio1: add your photo and resolution, then download it as a GIF or PNG and post it on X.";
const PREVIEW = { url: "/hack2/og.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1" };
// kept out of search together with /hack2
export const metadata: Metadata = {
  title: { absolute: TITLE }, description: ABOUT, alternates: { canonical: "/hack2/card" }, robots: { index: false, follow: true },
  openGraph: { type: "website", siteName: "Studio1", title: TITLE, description: ABOUT, url: "/hack2/card", images: [PREVIEW] },
  twitter: { card: "summary_large_image", title: TITLE, description: ABOUT, images: [PREVIEW] },
};
export const viewport: Viewport = { themeColor: "#111111" };

export default function CardPage() {
  preload("/hack2/card/sky.webp", { as: "image", fetchPriority: "high" });
  return (
    <main className={`nyh h2 hc ${inter.variable} ${mono.variable}`}>
      <nav className="h2-bar" aria-label="New Year's Hack">
        <Link className="h2-name" href="/hack2">new year’s<br />hack<Year /></Link>
        <a className="h2-studio" href="https://www.studio1hq.com" target="_blank" rel="noreferrer">by <i role="img" aria-label="Studio1" /></a>
        <Link className="h2-do" href="/hack2">Back to the hack</Link>
      </nav>
      <Maker url={abs("/hack2")} />
    </main>
  );
}

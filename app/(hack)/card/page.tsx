import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { abs } from "@/lib/seo";
import { inter, mono } from "../../newyearhack/fonts";
import { Bar } from "../../hack2/Bar";
import { Foot } from "../../hack2/Foot";
import { Maker } from "../../hack2/card/Maker";
import "../../newyearhack/nyh.css";
import "../../hack2/hack2.css";
import "../../hack2/card/card.css";

const TITLE = "Make your New Year's Hack 2027 card", ABOUT = "Make your participant card for New Year's Hack 2027 by Studio1: add your photo and resolution, then download it as a GIF or PNG and post it on X or LinkedIn.";
const PREVIEW = { url: "/hack2/og.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1" };
// kept out of search
export const metadata: Metadata = {
  title: { absolute: TITLE }, description: ABOUT, alternates: { canonical: "/card" }, robots: { index: false, follow: true },
  openGraph: { type: "website", siteName: "Studio1", title: TITLE, description: ABOUT, url: "/card", images: [PREVIEW] },
  twitter: { card: "summary_large_image", title: TITLE, description: ABOUT, images: [PREVIEW] },
};
export const viewport: Viewport = { themeColor: "#f6f6f4" };

export default function CardPage() {
  preload("/hack2/card/sky.webp", { as: "image", fetchPriority: "high" });
  return (
    <main className={`nyh h2 hc ${inter.variable} ${mono.variable}`}>
      <Bar />
      <Maker home={abs("")} />
      <Foot />
    </main>
  );
}

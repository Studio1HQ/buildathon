import type { Metadata } from "next";
import { Px } from "@/components/Logo";
import { LumaWordmark, NyhPostcard } from "./Postcard";
import { SeasonBanner } from "./SeasonBanner";
import { Invitation } from "./Invitation";
import "./nyh.css";

// New Year's Hack by Studio1: one screen, the mountain in white dots against a red sky. "Get invitation" opens the envelope; RSVP is on Luma.
const LUMA_URL = "https://luma.com/9xqa1ewd";

export const metadata: Metadata = {
  title: { absolute: "New Year's Hack 2027 by Studio1" },
  description: "New Year's Hack 2027 by Studio1: a hackathon to start the year building. Register on Luma to get updates when registrations open.",
  alternates: { canonical: "/newyearhack" },
  openGraph: { title: "New Year's Hack 2027 by Studio1", description: "A hackathon to start the year building. Register for updates.", url: "/newyearhack" },
};

export default function NewYearsHack() {
  return (
    <main className="nyh">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="nyh-mountain" src="/newyearhack/mountain-white.webp" alt="" width={3840} height={1383} fetchPriority="high" />
      <SeasonBanner />
      <div className="nyh-intro">
        <h1>
          Ne<Px>w</Px> <Px>Y</Px>ear&rsquo;s <br />Ha<Px>c</Px>k 2027
        </h1>
        <div className="nyh-by">by <span role="img" aria-label="Studio1" /></div>
        <p>Build a resolution that won&rsquo;t quit by February.</p>
        <div className="nyh-actions">
          <Invitation>
            <NyhPostcard register={LUMA_URL} />
          </Invitation>
          <a className="nyh-btn nyh-rsvp" href={LUMA_URL} target="_blank" rel="noopener noreferrer" aria-label="RSVP on Luma">
            <span aria-hidden>RSVP on</span>
            <LumaWordmark />
          </a>
        </div>
      </div>
    </main>
  );
}

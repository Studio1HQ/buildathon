import type { Metadata } from "next";
import { NyhPostcard } from "./Postcard";
import { Envelope } from "./Envelope";
import "./nyh.css";

// New Year's Hack by Studio1: a sealed envelope that opens into the invitation postcard, a one-page site that collects interest on Luma.
// Replace LUMA_URL with the event page once it exists.
const LUMA_URL = "https://luma.com/studio1"; // TODO: New Year's Hack Luma event link

export const metadata: Metadata = {
  title: { absolute: "New Year's Hack 2027 by Studio1" },
  description: "New Year's Hack 2027 by Studio1: a hackathon to start the year building. Register on Luma to get updates when registrations open.",
  alternates: { canonical: "/newyearhack" },
  openGraph: { title: "New Year's Hack 2027 by Studio1", description: "A hackathon to start the year building. Register for updates.", url: "/newyearhack" },
};

export default function NewYearsHack() {
  return (
    <main className="nyh">
      <Envelope>
        <NyhPostcard register={LUMA_URL} />
      </Envelope>
    </main>
  );
}

import type { Metadata } from "next";
import { fromLink, toLink } from "../../hack2/card/link";
import Home from "../page";

export { viewport } from "../page";

/** The link in a participant's post: the main page itself, with a picture of their hack card for X and LinkedIn to show. */
export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }): Promise<Metadata> {
  const who = fromLink(await searchParams), url = who.name ? toLink(who) : "/";
  const title = who.name ? `${who.name} is building at New Year's Hack 2027` : "New Year's Hack 2027 by Studio1", description = "Two weeks to finish an old project or start a new one, from 16 to 31 January. Free and online, alone or in a team of up to four.";
  const images = [{ url: who.name ? url.replace("/in?", "/in/picture?") : "/hack2/og.jpg", width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title }, description, alternates: { canonical: url }, robots: { index: false, follow: true },
    openGraph: { type: "website", siteName: "Studio1", title, description, url, images }, twitter: { card: "summary_large_image", title, description, images },
  };
}

export default Home;

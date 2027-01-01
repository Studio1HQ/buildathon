import type { Metadata, Viewport } from "next";
import { KIT, KitPage } from "../../hack2/Kit";

const images = [{ url: "/hack2/og.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1" }];
export const metadata: Metadata = {
  title: { absolute: KIT.page }, description: KIT.about, alternates: { canonical: "/kit" },
  openGraph: { type: "website", siteName: "Studio1", title: KIT.page, description: KIT.about, url: "/kit", images },
};
export const viewport: Viewport = { themeColor: "#f6f6f4" };

export default function Kit() {
  return <KitPage />;
}

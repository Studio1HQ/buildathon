import { faq, site, sponsors } from "./content";

/** Absolute URL on the live site. */
export const abs = (path = "") => `${site.siteUrl}${path}`;

/** What a page of the Buildathon 2026 shows when its link is shared. A page's own openGraph replaces the whole one of the layout, so it has to name the picture again. */
export const share = (url: string, title: string) => ({
  type: "website" as const, siteName: `${site.name} by Studio1`, locale: "en_IN", url, title: `${title} | ${site.name} ${site.edition} by Studio1`,
  images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} ${site.edition} by Studio1` }],
});

/**
 * Structured data (schema.org JSON-LD). Search engines use it for rich
 * results, and AI answer engines use it to quote exact facts: dates, format,
 * price, organiser, FAQ.
 */
export function jsonLd() {
  const org = {
    "@type": "Organization",
    "@id": abs("#org"),
    name: "Studio1",
    alternateName: ["Studio One", "Studio1HQ"],
    url: site.studioUrl,
    sameAs: ["https://www.linkedin.com/company/studio1hq/", "https://x.com/Studio1HQ", "https://github.com/Studio1HQ", "https://www.instagram.com/studio1_hq/", "https://www.youtube.com/@studio1hq/", "https://dev.to/studio1hq", site.discordUrl],
    logo: abs("/studio1-logo.svg"),
    email: site.contact,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "WebSite",
        "@id": abs("#website"),
        name: "Studio1 Hackathons",
        alternateName: ["New Year's Hack by Studio1", `${site.name} by Studio1`],
        url: abs(),
        publisher: { "@id": abs("#org") },
        inLanguage: "en",
      },
    ],
  };
}

/** The Buildathon of 2026 itself: dates, venue, sponsors and FAQ. Only on its own page, /buildathon-2026. */
export const buildathonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Event",
      additionalType: "https://en.wikipedia.org/wiki/Hackathon",
      keywords: site.keywords.join(", "),
      "@id": abs("/buildathon-2026#event"),
      name: `${site.name} ${site.edition} by Studio1`,
      description: site.description,
      url: abs("/buildathon-2026"),
      image: [abs("/og.png")],
      startDate: "2026-12-12",
      endDate: "2026-12-26",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
      location: [
        { "@type": "VirtualLocation", url: abs("/buildathon-2026") },
        {
          "@type": "Place",
          name: "Regent Education and Research Foundation (RERF), Barrackpore",
          address: { "@type": "PostalAddress", addressLocality: "Barrackpore, Kolkata", addressRegion: "West Bengal", addressCountry: "IN" },
          geo: { "@type": "GeoCoordinates", latitude: 22.7606, longitude: 88.3765 },
          hasMap: site.venue.mapsUrl,
        },
      ],
      subEvent: [
        {
          "@type": "Event",
          name: "Round 1: online build and project submission",
          startDate: "2026-12-12",
          endDate: "2026-12-20",
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          location: { "@type": "VirtualLocation", url: site.submitUrl },
        },
        {
          "@type": "Event",
          name: "Round 2: Buildathon day (final build, judging and closing ceremony)",
          startDate: "2026-12-26T10:00:00+05:30",
          endDate: "2026-12-26T18:00:00+05:30",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: { "@type": "Place", name: site.venue.name, address: { "@type": "PostalAddress", addressLocality: "Barrackpore, Kolkata", addressRegion: "West Bengal", addressCountry: "IN" } },
        },
      ],
      organizer: { "@id": abs("#org") },
      audience: { "@type": "Audience", audienceType: "Students and developers in Kolkata and across India" },
      sponsor: sponsors.filter((s) => s.tier === "main").map((s) => ({ "@type": "Organization", name: s.name, url: s.href })),
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        availability: "https://schema.org/SoldOut", // it is over
        url: abs("/buildathon-2026"),
        validFrom: "2026-12-10",
      },
    },
    {
      "@type": "FAQPage",
      "@id": abs("/buildathon-2026#faq"),
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
});

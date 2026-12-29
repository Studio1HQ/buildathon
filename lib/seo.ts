import { faq, site, sponsors } from "./content";

/** Absolute URL on the live site. */
export const abs = (path = "") => `${site.siteUrl}${path}`;

/**
 * Structured data (schema.org JSON-LD). Search engines use it for rich
 * results, and AI answer engines use it to quote exact facts: dates, format,
 * price, organiser, FAQ.
 */
export function jsonLd() {
  const org = {
    "@type": "Organization",
    "@id": abs("#org"),
    name: "Studio One",
    alternateName: "Studio1",
    url: site.studioUrl,
    sameAs: [site.studioUrl, "https://github.com/Studio1HQ", site.discordUrl],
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
        name: `${site.name} by Studio1`,
        url: abs(),
        publisher: { "@id": abs("#org") },
        inLanguage: "en",
      },
    ],
  };
}

/** The Buildathon of 2026 itself: dates, venue, sponsors and FAQ. Only on its own page, /2026. */
export const buildathonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Event",
      additionalType: "https://en.wikipedia.org/wiki/Hackathon",
      keywords: site.keywords.join(", "),
      "@id": abs("/2026#event"),
      name: `${site.name} ${site.edition} by Studio1`,
      description: site.description,
      url: abs("/2026"),
      image: [abs("/og.png")],
      startDate: "2026-12-12",
      endDate: "2026-12-26",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
      location: [
        { "@type": "VirtualLocation", url: abs("/2026") },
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
        availability: "https://schema.org/InStock",
        url: site.registerUrl,
        validFrom: "2026-12-10",
      },
    },
    {
      "@type": "FAQPage",
      "@id": abs("/2026#faq"),
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
});

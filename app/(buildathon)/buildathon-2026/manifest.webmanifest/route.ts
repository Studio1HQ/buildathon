import { site } from "@/lib/content";

// The Buildathon's own web app manifest; the site's (app/manifest.ts) is New Year's Hack's.
export const dynamic = "force-static";

export const GET = () =>
  Response.json(
    {
      name: `${site.name} ${site.edition} by Studio1`,
      short_name: site.name,
      description: site.description,
      start_url: "/buildathon-2026",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#ffffff",
      icons: [
        { src: "/brand-kit/buildathon-icon.svg", sizes: "any", type: "image/svg+xml" },
        { src: "/brand-kit/buildathon-icon.png", sizes: "512x512", type: "image/png" },
      ],
    },
    { headers: { "Content-Type": "application/manifest+json" } },
  );

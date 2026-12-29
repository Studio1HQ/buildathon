import { ABOUT } from "../hack2/facts";

/** New Year's Hack as a web app. A plain route, because Next.js puts an app/manifest.ts on every page and the Buildathon 2026 has its own (/buildathon-2026/manifest.webmanifest). */
export const dynamic = "force-static";

export const GET = () =>
  Response.json(
    {
      name: "New Year's Hack 2027 by Studio1",
      short_name: "New Year's Hack",
      description: ABOUT,
      start_url: "/",
      display: "standalone",
      background_color: "#f6f6f4",
      theme_color: "#f6f6f4",
      icons: [
        { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
        { src: "/hack2/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    { headers: { "Content-Type": "application/manifest+json" } },
  );

import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

// Open to every crawler, including AI answer engines (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended).
// A rule covers everything that starts with it, so the files of the public brand kit are let in by name.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: ["/", "/brand-kit"], disallow: ["/brand", "/social"] }],
    sitemap: [abs("/sitemap.xml"), abs("/buildathon-2026/sitemap.xml")],
    host: abs(),
  };
}

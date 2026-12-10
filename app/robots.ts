import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

// Open to every crawler, including AI answer engines (GPTBot, ClaudeBot, PerplexityBot, Google-Extended).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/brand", "/social"] }],
    sitemap: abs("/sitemap.xml"),
    host: abs(),
  };
}

import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: abs("/2026"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: abs("/community-partners"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: abs("/sponsors"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: abs("/rulebook"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: abs("/guide"), lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: abs("/problem-statements"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: abs("/hall-of-fame"), lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: abs("/badge"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: abs("/brand-kit"), lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: abs("/llms.txt"), lastModified: now, changeFrequency: "weekly", priority: 0.3 },
  ];
}

import type { MetadataRoute } from "next";
import { UPDATED } from "./hack2/facts";
import { abs } from "@/lib/seo";

/** The pages of New Year's Hack for search engines. The Buildathon 2026 has its own list (/buildathon-2026/sitemap.xml). */
const PAGES: [path: string, priority: number][] = [["/", 1], ["/pull-the-plug", 0.8], ["/break-in", 0.8], ["/side-quest", 0.7], ["/card", 0.6], ["/kit", 0.5]];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority]) => ({ url: abs(path), lastModified: UPDATED, priority }));
}

import type { MetadataRoute } from "next";
import { UPDATED } from "./hack2/facts";
import { abs } from "@/lib/seo";

/** Every page for search engines, with the day it really last changed. New Year's Hack comes first; the pages of the Buildathon 2026 are finished. */
const PAGES: [path: string, changed: string, priority: number][] = [
  ["/", UPDATED, 1],
  ["/pull-the-plug", UPDATED, 0.8],
  ["/break-in", UPDATED, 0.8],
  ["/card", UPDATED, 0.6],
  ["/2026", "2026-12-29", 0.7],
  ["/leaderboard", "2026-12-26", 0.7],
  ["/sponsors", "2026-12-29", 0.5],
  ["/community-partners", "2026-12-29", 0.5],
  ["/hall-of-fame", "2026-12-26", 0.5],
  ["/rulebook", "2026-12-25", 0.5],
  ["/guide", "2026-12-25", 0.4],
  ["/problem-statements", "2026-12-20", 0.5],
  ["/badge", "2026-12-23", 0.3],
  ["/brand-kit", "2026-12-12", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, lastModified, priority]) => ({ url: abs(path), lastModified, priority }));
}

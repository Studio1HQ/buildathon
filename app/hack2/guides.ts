import { readFileSync } from "node:fs";
import { join } from "node:path";
import { abs } from "@/lib/seo";

/** A track as one Markdown text with every exact command and setting, for a coding agent or for somebody who wants them all in one place (CopyGuide.tsx). The page itself keeps to plain words.
 *  The texts are the files in ./guides. Their steps come from Busbar's docs for version 1.5.5 and from CybeDefend's README and skill. */
export const guide = (slug: string) => readFileSync(join(process.cwd(), "app/hack2/guides", `${slug}.md`), "utf8").replace(/\r\n/g, "\n").replace("{page}", abs(`/${slug}`));

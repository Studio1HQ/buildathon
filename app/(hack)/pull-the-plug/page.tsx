import type { Viewport } from "next";
import { PULL_THE_PLUG, testMeta } from "../../newyearhack/briefs";
import { TestPage } from "../../hack2/TestPage";

export const metadata = testMeta(PULL_THE_PLUG, "/");
export const viewport: Viewport = { themeColor: "#f6f6f4" };

export default function PullThePlug() {
  return <TestPage brief={PULL_THE_PLUG} />;
}

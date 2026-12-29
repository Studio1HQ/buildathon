import type { Viewport } from "next";
import { TestPage, testMeta } from "../../newyearhack/TestPage";
import { PULL_THE_PLUG } from "../../newyearhack/briefs";
import "../hack2.css";

export const metadata = testMeta(PULL_THE_PLUG, "/hack2");
export const viewport: Viewport = { themeColor: "#f6f6f4" };

export default function PullThePlug() {
  return <TestPage brief={PULL_THE_PLUG} home="/hack2" />;
}

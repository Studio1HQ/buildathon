import type { Viewport } from "next";
import { BREAK_IN, testMeta } from "../../newyearhack/briefs";
import { TestPage } from "../../hack2/TestPage";

export const metadata = testMeta(BREAK_IN, "/");
export const viewport: Viewport = { themeColor: "#f6f6f4" };

export default function BreakIn() {
  return <TestPage brief={BREAK_IN} />;
}

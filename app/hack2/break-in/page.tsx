import type { Viewport } from "next";
import { BREAK_IN, testMeta } from "../../newyearhack/briefs";
import { TestPage } from "../TestPage";

export const metadata = testMeta(BREAK_IN, "/hack2");
export const viewport: Viewport = { themeColor: "#f6f6f4" };

export default function BreakIn() {
  return <TestPage brief={BREAK_IN} />;
}

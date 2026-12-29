import type { Viewport } from "next";
import { TestPage, testMeta } from "../../newyearhack/TestPage";
import { BREAK_IN } from "../../newyearhack/briefs";
import "../hack2.css";

export const metadata = testMeta(BREAK_IN, "/hack2");
export const viewport: Viewport = { themeColor: "#f6f6f4" };

export default function BreakIn() {
  return <TestPage brief={BREAK_IN} home="/hack2" />;
}

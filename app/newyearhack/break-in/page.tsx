import { BREAK_IN, testMeta } from "../briefs";
import { TestPage } from "../TestPage";

export const metadata = testMeta(BREAK_IN, "/newyearhack");

export default function BreakIn() {
  return <TestPage brief={BREAK_IN} />;
}

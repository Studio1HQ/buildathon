import { TestPage, testMeta } from "../TestPage";
import { BREAK_IN } from "../briefs";

export const metadata = testMeta(BREAK_IN, "/newyearhack");

export default function BreakIn() {
  return <TestPage brief={BREAK_IN} home="/newyearhack" />;
}

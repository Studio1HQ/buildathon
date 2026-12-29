import { TestPage, testMeta } from "../TestPage";
import { PULL_THE_PLUG } from "../briefs";

export const metadata = testMeta(PULL_THE_PLUG, "/newyearhack");

export default function PullThePlug() {
  return <TestPage brief={PULL_THE_PLUG} home="/newyearhack" />;
}

import { PULL_THE_PLUG, testMeta } from "../briefs";
import { TestPage } from "../TestPage";

export const metadata = testMeta(PULL_THE_PLUG, "/newyearhack");

export default function PullThePlug() {
  return <TestPage brief={PULL_THE_PLUG} />;
}

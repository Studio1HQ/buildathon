import type { Viewport } from "next";
import { QUEST, testMeta } from "../../newyearhack/briefs";
import { QuestPage } from "../../hack2/TestPage";

export const metadata = testMeta(QUEST, "/");
export const viewport: Viewport = { themeColor: "#f6f6f4" };

export default function SideQuest() {
  return <QuestPage />;
}

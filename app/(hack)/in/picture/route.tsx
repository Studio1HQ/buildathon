import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { fromLink } from "../../../hack2/card/link";

/* eslint-disable @next/next/no-img-element */
// The picture of a participant's link, 1200 by 630. Everything but the person is already on the ground (scripts/hack2-share.mjs); this writes who it is, twice: above the title and on the card.
const file = (name: string) => readFile(join(process.cwd(), "assets/hack2-share", name));

export async function GET(request: Request) {
  const { name, handle, track } = fromLink(Object.fromEntries(new URL(request.url).searchParams));
  const [ground, medium, bold] = await Promise.all([file(`track-${track}.jpg`), file("inter-500.ttf"), file("inter-600.ttf")]);
  // long names get smaller until they fit their line
  const n = [...name].length, line = Math.min(34, 1130 / (n + 15)), card = Math.min(29, 500 / Math.max(1, n));
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", position: "relative", fontFamily: "Inter", whiteSpace: "nowrap" }}>
        <img src={`data:image/jpeg;base64,${ground.toString("base64")}`} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0 }} />
        <div style={{ position: "absolute", left: 62, top: 145, height: 48, display: "flex", alignItems: "center", fontSize: line, fontWeight: 500, letterSpacing: "-0.04em", color: "#666" }}>
          <span style={{ color: "#111" }}>{name || "I"}</span><span style={{ marginLeft: "0.26em" }}>{name ? "is building at" : "am building at"}</span>
        </div>
        <div style={{ position: "absolute", left: 812, top: 459, width: 272, height: 58, display: "flex", flexDirection: "column", justifyContent: handle ? "flex-start" : "center" }}>
          <div style={{ display: "flex", height: 34, alignItems: "center", fontSize: card, fontWeight: 600, letterSpacing: "-0.05em", color: "#f1f1ee" }}>{name || "participant"}</div>
          {handle && <div style={{ display: "flex", marginTop: 3, fontSize: 13.5, fontWeight: 500, letterSpacing: "-0.015em", color: "#9a9a98" }}>{`@${handle}`}</div>}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Inter", data: medium, weight: 500 }, { name: "Inter", data: bold, weight: 600 }], headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000" } },
  );
}

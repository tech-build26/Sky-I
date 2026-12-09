import { ImageResponse } from "next/og";
import { skyISectors } from "@/content/skyi-sectors";

export const alt = "Sky I industrial drone inspections across power generation, mining and petroleum, with site isolation preparation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 68, background: "#111b20", color: "#f0ece3" }}>
      <div style={{ display: "flex", color: "#01b0fc", fontSize: 25, letterSpacing: 4 }}>SKY I / SECTORS</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 86, lineHeight: 1.05 }}>
        <span>Industrial drone</span><span style={{ color: "#01b0fc" }}>inspections.</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 20, borderTop: "1px solid #658494", paddingTop: 24 }}>
        {[...skyISectors.industries, skyISectors.isolation].map(chapter => <div key={chapter.id} style={{ display: "flex", gap: 12, fontSize: 25 }}><span style={{ color: "#01b0fc" }}>{chapter.number}</span>{chapter.title}</div>)}
      </div>
    </div>, size,
  );
}

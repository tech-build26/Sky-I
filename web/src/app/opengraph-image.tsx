import { ImageResponse } from "next/og";

export const alt = "Sky I industrial drone services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 68, color: "#edf2f1", background: "#111b20" }}>
      <span style={{ fontSize: 28, color: "#01b0fc", letterSpacing: 5 }}>SKY I / SOUTH AFRICA</span>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 1.04 }}>
        <span>Industrial drone</span><span style={{ color: "#01b0fc" }}>services.</span>
      </div>
      <span style={{ fontSize: 29, borderTop: "1px solid #658494", paddingTop: 25 }}>Internal inspections · External inspections · Window washing</span>
    </div>, size,
  );
}

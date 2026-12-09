import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
export const alt = "Sky I — Drone window washing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const aircraft = await readFile(join(process.cwd(), "public/images/window-washing.png"));
  return new ImageResponse(<div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", padding:65, background:"#111b20", color:"#f0ece3", fontFamily:"sans-serif", position:"relative", overflow:"hidden" }}>
    <div style={{ display:"flex", fontSize:22, letterSpacing:4, color:"#01b0fc" }}>SKY I / WINDOW WASHING</div>
    <div style={{ display:"flex", flexDirection:"column", marginTop:85, fontSize:88, lineHeight:1.05, letterSpacing:-4 }}><span>A clearer</span><span style={{ color:"#01b0fc" }}>outlook.</span></div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`data:image/png;base64,${aircraft.toString("base64")}`} width={640} height={640} alt="" style={{ position:"absolute", right:-40, top:0 }} />
    <div style={{ display:"flex", marginTop:"auto", paddingTop:25, borderTop:"1px solid #f0ece345", fontSize:21, color:"#d8dddb" }}>Glazing & building exteriors · A site-specific approach</div>
  </div>, size);
}

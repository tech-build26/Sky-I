import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Sky I — External drone inspections";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const aircraft = await readFile(join(process.cwd(), "public/images/external-drone.png"));
  return new ImageResponse(<div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", padding:70, background:"#111b20", color:"#f0ece3", fontFamily:"sans-serif", position:"relative", overflow:"hidden" }}>
    <div style={{ display:"flex", fontSize:22, letterSpacing:4, color:"#01b0fc" }}>SKY I / EXTERNAL INSPECTIONS</div>
    <div style={{ display:"flex", flexDirection:"column", marginTop:90, fontSize:76, lineHeight:1.05, letterSpacing:-3 }}><span>The outside.</span><span style={{color:"#01b0fc"}}>In clearer detail.</span></div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`data:image/png;base64,${aircraft.toString("base64")}`} width={520} height={520} alt="" style={{ position:"absolute", right:-20, top:60, transform:"rotate(-8deg)" }} />
    <div style={{ display:"flex", marginTop:"auto", paddingTop:24, borderTop:"1px solid #f0ece345", fontSize:21, color:"#d8dddb" }}>Roofs · Facades · Towers · Storage assets</div>
  </div>, size);
}

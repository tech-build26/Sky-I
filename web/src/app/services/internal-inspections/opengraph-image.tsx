import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Sky I — Internal inspections with the Elios 3";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const aircraft = await readFile(join(process.cwd(), "public/images/elios_3.png"));
  return new ImageResponse(<div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", padding:70, background:"#111b20", color:"#f0ece3", fontFamily:"sans-serif", position:"relative", overflow:"hidden" }}>
    <div style={{ display:"flex", fontSize:22, letterSpacing:4, color:"#01b0fc" }}>SKY I / INTERNAL INSPECTIONS</div>
    <div style={{ display:"flex", flexDirection:"column", marginTop:75, fontSize:70, lineHeight:1.08, letterSpacing:-2 }}><span>A closer look.</span><span style={{color:"#01b0fc"}}>From the inside.</span></div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`data:image/png;base64,${aircraft.toString("base64")}`} width={920} height={575} alt="" style={{ position:"absolute", right:-245, top:25 }} />
    <div style={{ display:"flex", marginTop:"auto", paddingTop:24, borderTop:"1px solid #f0ece345", fontSize:21, color:"#d8dddb" }}>Elios 3 · Tanks, silos, boilers & ducting</div>
  </div>, size);
}

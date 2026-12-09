import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";

const origin = process.env.SKYI_TEST_ORIGIN || "http://localhost:3000";
const path = "/services/internal-inspections/";
const externalPath = "/services/external-inspections/";
const pages = new Map();
async function page(route) {
  const key = new URL(route,origin).pathname;
  if (pages.has(key)) return pages.get(key);
  const response = await fetch(new URL(key,origin));
  assert.equal(response.status,200,key);
  const html = await response.text();
  const result = {html,ids:new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]))};
  pages.set(key,result);return result;
}
const internal = await page(path);
assert.equal([...internal.html.matchAll(/<h1\b/g)].length,1,"one main heading");
assert.ok(internal.html.includes('href="https://skyi.co.za/services/internal-inspections/"'),"public canonical");
assert.ok(internal.html.includes('property="og:image"'),"share image metadata");
assert.ok(internal.html.includes('"@type":"Service"'),"service structured data");
assert.ok(!/data-inspection-enhanced="true"/.test(internal.html),"server HTML uses static aircraft");
assert.ok(!/\b(sasol|eskom)\b/i.test(internal.html),"no restricted client names");
assert.equal([...internal.html.matchAll(/name="internal-inspection-space"/g)].length,3,"native application controls render on server");
assert.equal([...internal.html.matchAll(/name="internal-inspection-faq"/g)].length,5,"native FAQs render on server");
let checkedLinks = 0;
const external = await page(externalPath);
assert.equal([...external.html.matchAll(/<h1\b/g)].length,1,"external page has one main heading");
assert.ok(external.html.includes('href="https://skyi.co.za/services/external-inspections/"'),"external public canonical");
assert.ok(external.html.includes('"@type":"Service"'),"external service schema");
assert.equal([...external.html.matchAll(/name="external-inspection-asset"/g)].length,3,"server-rendered native external choices");
assert.equal([...external.html.matchAll(/name="external-inspection-faq"/g)].length,5,"server-rendered native external FAQs");
assert.ok(external.html.includes('href="/contact/?service=external-inspections#contact"'),"external preselected enquiry");
assert.ok(!/\b(sasol|eskom)\b/i.test(external.html),"no restricted external client names");
const home = await page("/home/");
const heroLinks = [...home.html.matchAll(/<a\b[^>]*data-hero-choice="true"[^>]*>/g)].map(match => match[0]);
assert.ok(heroLinks.some(link => link.includes(`href="${externalPath}"`)),"home hero reaches the external route");
for (const route of ["/","/home/","/about/",path,externalPath]) {
  const {html} = await page(route);
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;","&"),new URL(route,origin));
    if (url.origin !== origin) continue;
    if (url.pathname.startsWith("/videos/")) continue;
    const target = await page(url.pathname);
    if (url.hash) assert.ok(target.ids.has(decodeURIComponent(url.hash.slice(1))),`${route} -> ${url.pathname}${url.hash}`);
    checkedLinks++;
  }
}
const robots = await (await fetch(`${origin}/robots.txt`)).text();
assert.ok(robots.includes("Sitemap: https://skyi.co.za/sitemap.xml"));
const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
assert.ok(sitemap.includes(`https://skyi.co.za${path}`));
assert.ok(sitemap.includes(`https://skyi.co.za${externalPath}`));
assert.ok(!sitemap.includes("localhost"));
const share = await fetch(`${origin}${path}opengraph-image/`);
assert.equal(share.status,200);
const png = Buffer.from(await share.arrayBuffer());
assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);
const externalShare = await fetch(`${origin}${externalPath}opengraph-image/`);
assert.equal(externalShare.status,200);
const externalPng = Buffer.from(await externalShare.arrayBuffer());
assert.equal(externalPng.readUInt32BE(16),1200);assert.equal(externalPng.readUInt32BE(20),630);
const result = {origin,routes:[...pages.keys()],checkedLinks,serverRenderedApplications:3,serverRenderedQuestions:5,staticAircraft:true,canonical:`https://skyi.co.za${path}`,share:{width:1200,height:630,bytes:png.length},external:{route:externalPath,applications:3,questions:5,heroRoute:true,preselectedEnquiry:true,share:{width:1200,height:630,bytes:externalPng.length}},sitemap:true,robots:true,restrictedClientsAbsent:true,limits:"HTTP/SSR checks. No browser emulation or real email submission."};
if (process.env.SKYI_TEST_OUTPUT) await writeFile(process.env.SKYI_TEST_OUTPUT,`${JSON.stringify(result,null,2)}\n`);
console.log(JSON.stringify(result,null,2));

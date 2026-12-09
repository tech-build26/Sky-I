import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
const origin=process.argv[2]||"http://localhost:3018";
const routes=["/","/home/","/about/","/contact/","/services/internal-inspections/","/services/external-inspections/","/services/window-washing/"];
const pages=new Map();
await Promise.all(routes.map(async route=>{
 const response=await fetch(new URL(route,origin));assert.equal(response.status,200,route);
 const html=await response.text();
 assert.equal([...html.matchAll(/<h1\b/g)].length,route==="/"?0:1,route+" heading");
 assert.ok(html.includes(`href="https://skyi.co.za${route}"`),route+" canonical");
 assert.ok(!/href="https?:\/\/(localhost|127\.0\.0\.1)/.test(html),route+" public routing");
 assert.ok(!/\b(sasol|eskom)\b/i.test(html),route+" restricted content");
 pages.set(route,{html,ids:new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))});
}));
const links=[];
for(const [path,{html}] of pages){
 for(const match of html.matchAll(/<(?:a|form)\b[^>]*\b(?:href|action)="([^"]+)"/g)){
  const href=match[1].replaceAll("&amp;","&");const url=new URL(href,new URL(path,origin));
  if(url.origin!==origin)continue;
  const target=pages.get(url.pathname);assert.ok(target,`${path} → ${href}`);
  if(url.hash)assert.ok(target.ids.has(decodeURIComponent(url.hash.slice(1))),`${path} fragment → ${href}`);
  links.push({from:path,to:href});
 }
}
const redirects=[];
for(const service of ["internal-inspections","external-inspections","window-washing"]){
 const response=await fetch(`${origin}/home/?service=${service}&glazing=Exterior%20windows&frequency=A%20one-off%20clean`,{redirect:"manual"});
 assert.equal(response.status,308);const location=response.headers.get("location");const url=new URL(location,origin);
 assert.equal(url.pathname,"/contact/");assert.equal(url.searchParams.get("service"),service);assert.equal(url.searchParams.get("glazing"),"Exterior windows");
 redirects.push({service,status:response.status,location});
}
const slash=await fetch(origin+"/contact",{redirect:"manual"});assert.equal(slash.status,308);assert.equal(slash.headers.get("location"),"/contact/");
assert.equal((await fetch(origin+"/home/?service=unknown",{redirect:"manual"})).status,200);
const sitemap=await(await fetch(origin+"/sitemap.xml")).text();assert.ok(sitemap.includes("https://skyi.co.za/contact/"));
assert.ok(pages.get("/contact/").html.includes('"@type":"ContactPage"'));
const result={origin,pages:routes,links,redirects,slashRedirect:slash.status,contactInSitemap:true,contactSchema:true};
await writeFile("docs/design/skyi-contact-page-20261029/http-checks.json",JSON.stringify(result,null,2));
console.log(JSON.stringify({pages:routes.length,links:links.length,redirects,slash:slash.status}));

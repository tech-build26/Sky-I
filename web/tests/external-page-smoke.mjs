import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';

const origin=process.env.SKYI_TEST_ORIGIN || 'http://localhost:3018';
const route='/services/external-inspections/';
const pages=new Map();
async function read(path){
  if(pages.has(path))return pages.get(path);
  const response=await fetch(new URL(path,origin));assert.equal(response.status,200,path);
  const html=await response.text();pages.set(path,html);return html;
}
const html=await read(route);
assert.equal([...html.matchAll(/<h1\b/g)].length,1);
assert.ok(html.includes('https://skyi.co.za/services/external-inspections/'));
assert.ok(html.includes('href="/contact/?service=external-inspections#contact"'));
assert.ok(html.includes('data-external-fallback'));
assert.match(html,/<button[^>]*data-external-pause[^>]*hidden/);
assert.ok(!html.includes('data-external-enhanced="true"'),'server fallback is available before animation');
const hrefs=[...html.matchAll(/href="([^"]+)"/g)].map(match=>match[1].replaceAll('&amp;','&'));
let links=0;
for(const href of new Set(hrefs)){
  if(!href.startsWith('/') && !href.startsWith('#'))continue;
  const url=new URL(href,new URL(route,origin));
  if(url.pathname.startsWith('/_next/') || /\.(woff2?|css|js)$/.test(url.pathname))continue;
  const destination=await read(url.pathname);
  if(url.hash)assert.ok(destination.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),href);
  links++;
}
for(const path of ['/home/','/services/internal-inspections/','/services/window-washing/']){
  assert.ok(!(await read(path)).includes('data-external-aircraft'),`external rig confined to its route: ${path}`);
}
assert.ok(html.includes('/drone-assets/phantom/reference/phantom-perspective.png'));
assert.ok(!html.includes('/images/external-drone.png'),'rejected drone is absent from the external page');
for(const asset of ['/drone-assets/phantom/reference/phantom-perspective.png','/drone-assets/phantom/textures/phantom-badge.png'])assert.equal((await fetch(new URL(asset,origin))).status,200);
assert.ok(!(await read('/sitemap.xml')).includes('localhost'));
const result={origin,route,pages:pages.size,checkedLinks:links,canonical:true,contactServiceHandoff:true,serverFallback:true,routeIsolation:true,originalAvailable:true,limits:'HTTP/SSR checks; no real message, physical device or live preference emulation.'};
if(process.env.SKYI_TEST_OUTPUT)await writeFile(process.env.SKYI_TEST_OUTPUT,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));

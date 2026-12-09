import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
const origin = process.env.WASHING_REVIEW_ORIGIN || "http://localhost:3016";
const routes = ["/", "/home/", "/about/", "/services/internal-inspections/", "/services/external-inspections/", "/services/window-washing/"];
const cache = new Map(), records = [];
async function page(path) {
  if (!cache.has(path)) { const response = await fetch(origin + path); assert.equal(response.status, 200, path); cache.set(path, await response.text()); }
  return cache.get(path);
}
for (const route of routes) {
  const html = await page(route);
  assert.ok(!/localhost|127\.0\.0\.1|sasol|eskom/i.test(html), `public content: ${route}`);
  const links = new Set(Array.from(html.matchAll(/href="([^"]+)"/g), m => m[1].replaceAll("&amp;", "&")).filter(value => value.startsWith("/") && !value.startsWith("/_next/")));
  for (const href of links) {
    const url = new URL(href, origin);
    const target = await page(url.pathname);
    if (url.hash) assert.ok(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `anchor ${route} -> ${href}`);
    records.push({ route, href, status: 200 });
  }
}
const washing = await page(routes.at(-1));
assert.equal((washing.match(/<h1\b/g) || []).length, 1);
assert.equal((washing.match(/name="window-washing-faq"/g) || []).length, 5);
assert.equal((washing.match(/<select\b/g) || []).length, 3);
assert.ok(washing.includes('action="/home/#contact"'));
assert.ok(washing.includes('https://skyi.co.za/services/window-washing/'));
assert.ok(washing.includes('application/ld+json'));
assert.ok(washing.includes('Illustrative cleaning environment'));
assert.ok((await page('/home/')).includes('href="/services/window-washing/"'));
assert.ok((await page('/sitemap.xml')).includes('https://skyi.co.za/services/window-washing/'));
const media = [];
for (const path of ['/services/window-washing/opengraph-image', '/_next/image?url=%2Fimages%2Fwindow-washing.png&w=1080&q=90', '/_next/image?url=%2Fimages%2Fskyi%2Fwindow-washing-cinematic-20261006.webp&w=1920&q=90']) {
  const response = await fetch(origin + path, { headers: { Accept: "image/webp" } });
  assert.equal(response.status, 200, path);
  media.push({ path, status: response.status, type: response.headers.get('content-type'), bytes: (await response.arrayBuffer()).byteLength });
}
await writeFile(new URL('./http-checks.json', import.meta.url), JSON.stringify({ origin, routes, linkChecks: records.length, records, media, staticChecks: 'SSR headings, native form, three selects, five FAQs, illustration caption, public canonical/schema, home link, sitemap, no localhost/restricted clients' }, null, 2));
console.log(JSON.stringify({ routes: routes.length, linkChecks: records.length, media }));

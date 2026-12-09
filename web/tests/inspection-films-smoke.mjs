import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const origin = process.env.SKYI_TEST_ORIGIN || "http://localhost:3000";
const routes = ["/", "/home/", "/about/", "/contact/", "/services/internal-inspections/", "/services/external-inspections/", "/services/window-washing/"];
const pages = new Map();
for (const route of routes) {
  const response = await fetch(new URL(route, origin));
  assert.equal(response.status, 200, route);
  const html = await response.text();
  pages.set(route, { html, ids: new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])) });
}
const internal = pages.get(routes[4]);
const external = pages.get(routes[5]);
const home = pages.get("/home/");
assert.ok(internal.html.indexOf('id="inside-the-asset"') < internal.html.indexOf('id="inspection-films"'));
assert.ok(internal.html.indexOf('id="inspection-films"') < internal.html.indexOf('id="inspection-spaces"'));
assert.equal([...internal.html.matchAll(/name="inspection-film"/g)].length, 2);
assert.ok(home.html.includes('href="/services/internal-inspections/#inspection-films"'));
assert.ok(external.html.indexOf('id="external-film"') > external.html.indexOf('id="external-perspective"'));
assert.ok(external.html.indexOf('id="external-film"') < external.html.indexOf('id="external-planning"'));
const media = [
  { source: "media/internal-inspectio.mp4", served: "/videos/internal-inspection.mp4", page: internal, poster: "/images/skyi/films/internal-view.jpg" },
  { source: "media/downward-inspection.mp4", served: "/videos/downward-inspection.mp4", page: internal, poster: "/images/skyi/films/downward-view.jpg" },
  { source: "media/external-inspection.mp4", served: "/videos/external-operator-inspection.mp4", page: external, poster: "/images/skyi/films/external-operator.jpg" },
];
const mediaChecks = [];
for (const film of media) {
  const tag = [...film.page.html.matchAll(/<video\b[^>]*>/g)].map(m => m[0]).find(tag => tag.includes(`src="${film.served}"`));
  assert.ok(tag, film.served);
  assert.match(tag, /controls=""/);
  assert.match(tag, /preload="none"/);
  assert.match(tag, /playsInline=""/i);
  assert.doesNotMatch(tag, /autoPlay|\bloop=/i);
  assert.ok(tag.includes(`poster="${film.poster}"`));
  const source = await readFile(new URL(`../../${film.source}`, import.meta.url));
  const served = await readFile(new URL(`../public${film.served}`, import.meta.url));
  const sha = buffer => createHash("sha256").update(buffer).digest("hex");
  assert.equal(sha(source), sha(served), "original preserved byte-for-byte");
  const range = await fetch(new URL(film.served, origin), { headers: { Range: "bytes=0-1023" } });
  assert.equal(range.status, 206, "native seeking supports HTTP ranges");
  assert.equal(range.headers.get("content-range"), `bytes 0-1023/${source.length}`);
  assert.equal((await range.arrayBuffer()).byteLength, 1024);
  const poster = await fetch(new URL(film.poster, origin));
  assert.equal(poster.status, 200);
  assert.match(poster.headers.get("content-type"), /image\/jpeg/);
  mediaChecks.push({ video: film.served, bytes: source.length, sha256: sha(source), range: 206, poster: film.poster });
}
let links = 0;
for (const [route, { html }] of pages) {
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;", "&"), new URL(route, origin));
    if (url.origin !== origin || !pages.has(url.pathname)) continue;
    if (url.hash) assert.ok(pages.get(url.pathname).ids.has(decodeURIComponent(url.hash.slice(1))), `${route} → ${url.pathname}${url.hash}`);
    links++;
  }
}
const result = { origin, pages: pages.size, localLinks: links, media: mediaChecks };
if (process.env.SKYI_TEST_OUTPUT) await writeFile(process.env.SKYI_TEST_OUTPUT, JSON.stringify(result, null, 2) + "\n");
console.log(JSON.stringify(result, null, 2));

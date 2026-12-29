import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("dist");
const routes = [
  "/",
  "/about/",
  "/blog/",
  "/blog/factory-fabrication-for-custom-stone-projects/",
  "/blog/how-to-select-nero-marquina-slabs/",
  "/blog/marble-vs-granite-for-black-stone-countertops/",
  "/blog/nero-marquina-backsplash/",
  "/blog/nero-marquina-bar-top/",
  "/blog/nero-marquina-basin/",
  "/blog/nero-marquina-bathroom/",
  "/blog/nero-marquina-blocks/",
  "/blog/nero-marquina-bookmatched-marble/",
  "/blog/nero-marquina-console-table/",
  "/blog/nero-marquina-dining-tables/",
  "/blog/nero-marquina-fireplace/",
  "/blog/nero-marquina-flooring/",
  "/blog/nero-marquina-kitchen-island/",
  "/blog/nero-marquina-kitchen/",
  "/blog/nero-marquina-marble-care/",
  "/blog/nero-marquina-marble-countertops/",
  "/blog/nero-marquina-marble-finishes/",
  "/blog/nero-marquina-marble-mosaic/",
  "/blog/nero-marquina-shower-walls/",
  "/blog/nero-marquina-marble-slab/",
  "/blog/nero-marquina-marble-supplier/",
  "/blog/nero-marquina-elevator-surrounds/",
  "/blog/nero-marquina-coffee-tables/",
  "/blog/nero-marquina-reception-desks/",
  "/blog/nero-marquina-stairs/",
  "/blog/nero-marquina-tiles/",
  "/blog/nero-marquina-vanity-tops/",
  "/blog/nero-marquina-vs-copacabana-granite/",
  "/blog/nero-marquina-vs-grand-antique-marble/",
  "/blog/nero-marquina-vs-st-laurent-marble/",
  "/blog/nero-marquina-wall-cladding/",
  "/blog/what-is-nero-marquina-marble/",
  "/contact/",
  "/products/",
  "/products/category/black-marble/",
  "/products/category/exotic-stone/",
  "/products/category/finished-stonework/",
  "/products/category/slabs-and-blocks/",
  "/products/copacabana-granite/",
  "/products/grand-antique-marble/",
  "/products/ice-flower-marble/",
  "/products/nero-marquina-basin/",
  "/products/nero-marquina-blocks/",
  "/products/nero-marquina-countertops/",
  "/products/nero-marquina-marble/",
  "/products/nero-marquina-slabs/",
  "/products/nero-marquina-tiles/",
  "/products/st-laurent-marble/",
];

for (const route of routes) {
  const file = route === "/" ? path.join(root, "index.html") : path.join(root, route, "index.html");
  await stat(file);
}

const home = await readFile(path.join(root, "index.html"), "utf8");
assert.match(home, /<title>Nero Marquina Marble Slabs and Custom Fabrication \| Shuitou Factory<\/title>/);
assert.match(
  home,
  /Premium Nero Marquina black marble slabs, tiles and custom stonework from Shuitou, Fujian\. Factory supply for B2B buyers, designers and luxury projects\./,
);
assert.match(home, /property="og:image"/);
assert.match(home, /og:image:width" content="1200"/);
assert.match(home, /"@type":"Organization"/);
assert.match(home, /mailto:info@neromarquina\.com/);
assert.doesNotMatch(home, /cdn-cgi\/l\/email-protection/);
assert.doesNotMatch(home, /Pure static site for Cloudflare Pages/);
assert.doesNotMatch(home, /Cloudflare Pages/);

const contact = await readFile(path.join(root, "contact/index.html"), "utf8");
assert.match(contact, /mailto:info@neromarquina\.com/);
assert.match(contact, /action="https:\/\/formspree\.io\/f\/mlgyrjwq"/);
assert.match(contact, /name="_gotcha"/);
assert.match(contact, /aria-hidden="true"/);
assert.doesNotMatch(contact, /Formspree/);
assert.doesNotMatch(contact, /Cloudflare/);
assert.doesNotMatch(contact, /cdn-cgi\/l\/email-protection/);

const product = await readFile(path.join(root, "products/nero-marquina-slabs/index.html"), "utf8");
assert.match(product, /"@type":"Product"/);

const sitemap = await readFile(path.join(root, "sitemap.xml"), "utf8");
assert.match(sitemap, /<urlset/);
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(locs.length, routes.length, `sitemap has ${locs.length} urls`);
for (const route of routes) {
  assert.ok(locs.includes(`https://neromarquina.com${route}`), route);
  assert.ok(sitemap.includes("<lastmod>2026-12-29</lastmod>"));
}

const robots = await readFile(path.join(root, "robots.txt"), "utf8");
assert.match(robots, /Sitemap: https:\/\/neromarquina\.com\/sitemap\.xml/);
await stat(path.join(root, "sitemap-index.xml"));
await stat(path.join(root, "favicon.svg"));
await stat(path.join(root, "favicon.ico"));
await stat(path.join(root, "apple-touch-icon.png"));
await stat(path.join(root, "og/nero-marquina-og.jpg"));
await stat(path.join(root, "_headers"));
await stat(path.join(root, "_routes.json"));

const notFound = await readFile(path.join(root, "404.html"), "utf8");
assert.match(notFound, /This page is not on the Nero Marquina site/);
assert.match(notFound, /noindex/);

console.log(`verified ${routes.length} routes, sitemap.xml, and remediation markers`);

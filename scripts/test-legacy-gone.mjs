import assert from "node:assert/strict";
import { handleLegacyRequest, isLegacyGonePath } from "../functions/legacy-gone.js";

const gone = [
  "/bionic.php",
  "/bionic.php/",
  "/hidey.php",
  "/HIDE.PHP",
  "/old/cache.php",
  "/wp-includes/something.php",
  "/7277378458.htm",
  "/7277378458.html",
  "/7277378458.HTM",
  "/42.htm",
];

const kept = [
  "/",
  "/about/",
  "/contact/",
  "/products/",
  "/products/nero-marquina-slabs/",
  "/products/category/black-marble/",
  "/blog/how-to-select-nero-marquina-slabs/",
  "/favicon.ico",
  "/sitemap.xml",
  "/7277378458",
  "/blog/7277378458.htm",
  "/assets/images/optimized/hero/nero-marquina-hero.webp",
];

for (const path of gone) assert.equal(isLegacyGonePath(path), true, path);
for (const path of kept) assert.equal(isLegacyGonePath(path), false, path);

const missed = await handleLegacyRequest(new Request("https://neromarquina.com/bionic.php?x=1"), async () => {
  throw new Error("next() should not run for a removed PHP url");
});
assert.equal(missed.status, 410);
assert.match(await missed.text(), /This page has been removed/);

let called = false;
const keptResponse = await handleLegacyRequest(new Request("https://neromarquina.com/about/"), async () => {
  called = true;
  return new Response("ok", { status: 200 });
});
assert.equal(called, true);
assert.equal(keptResponse.status, 200);

console.log("legacy 410 checks passed");

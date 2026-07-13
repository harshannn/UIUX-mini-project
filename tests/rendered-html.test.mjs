import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html", host: "localhost" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the RideShare landing experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>RideShare — Share rides\. Save more\. Travel together\.<\/title>/i);
  assert.match(html, /Share rides\./);
  assert.match(html, /Designed for better journeys/);
  assert.match(html, /Rides made safe/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("renders the search and driver showcase routes", async () => {
  const [findResponse, offerResponse] = await Promise.all([render("/find"), render("/offer")]);
  assert.equal(findResponse.status, 200);
  assert.equal(offerResponse.status, 200);
  assert.match(await findResponse.text(), /Find your perfect ride/);
  assert.match(await offerResponse.text(), /Your route can/);
});

test("removes all starter-preview dependencies", async () => {
  const [page, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);
  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});

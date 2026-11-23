import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import worker from "../worker/index.js";

const sample = fs.readFileSync(new URL("./fixtures/reviews.sample.json", import.meta.url), "utf8");
const version = JSON.parse(sample).version;

const bucket = objects => ({ get: async key => (key in objects ? { text: async () => objects[key] } : null) });
const assets = () => { const calls = []; return { calls, fetch: async req => { calls.push(new URL(req.url).pathname); return new Response("asset", { status: 200 }); } }; };
const call = (path, env, init) => worker.fetch(new Request(`https://example.test${path}`, init), env);

test("serves current.json with the contract headers", async () => {
  const env = { ASSETS: assets(), REVIEWS: bucket({ "reviews/current.json": sample }) };
  const res = await call("/data/reviews.json", env);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("Content-Type"), "application/json");
  assert.equal(res.headers.get("Cache-Control"), "public, max-age=300, stale-while-revalidate=86400");
  assert.equal(res.headers.get("X-Robots-Tag"), "noindex");
  assert.equal(res.headers.get("ETag"), `"${version}"`);
  assert.equal(await res.text(), sample);
  assert.deepEqual(env.ASSETS.calls, []);
});

test("If-None-Match with the current version answers 304", async () => {
  const env = { ASSETS: assets(), REVIEWS: bucket({ "reviews/current.json": sample }) };
  const res = await call("/data/reviews.json", env, { headers: { "If-None-Match": `"${version}"` } });
  assert.equal(res.status, 304);
  assert.equal(res.headers.get("ETag"), `"${version}"`);
});

test("HEAD returns headers without a body", async () => {
  const env = { ASSETS: assets(), REVIEWS: bucket({ "reviews/current.json": sample }) };
  const res = await call("/data/reviews.json", env, { method: "HEAD" });
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "");
});

for (const [name, env] of [
  ["missing object", { REVIEWS: bucket({}) }],
  ["R2 throws", { REVIEWS: { get: async () => { throw new Error("r2 down"); } } }],
  ["corrupt JSON", { REVIEWS: bucket({ "reviews/current.json": "{nope" }) }],
  ["no version", { REVIEWS: bucket({ "reviews/current.json": "{}" }) }],
  ["no binding", {}]
]) {
  test(`503 when ${name}`, async () => {
    const res = await call("/data/reviews.json", { ASSETS: assets(), ...env });
    assert.equal(res.status, 503);
    assert.equal(res.headers.get("Cache-Control"), "no-store");
    assert.equal(res.headers.get("X-Robots-Tag"), "noindex");
  });
}

test("other methods on the dataset path are rejected", async () => {
  const res = await call("/data/reviews.json", { ASSETS: assets(), REVIEWS: bucket({}) }, { method: "POST" });
  assert.equal(res.status, 405);
});

test("every other path goes to assets untouched", async () => {
  const env = { ASSETS: assets(), REVIEWS: bucket({}) };
  for (const path of ["/", "/tiny/", "/data/tiny.js", "/data/reviews.json.bak", "/data/reviews.jsonx"]) {
    const res = await call(path, env);
    assert.equal(await res.text(), "asset");
  }
  assert.deepEqual(env.ASSETS.calls, ["/", "/tiny/", "/data/tiny.js", "/data/reviews.json.bak", "/data/reviews.jsonx"]);
});

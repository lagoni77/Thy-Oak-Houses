import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = p => fs.readFileSync(new URL(p, root), "utf8");
const fixture = () => JSON.parse(read("test/fixtures/reviews.sample.json"));

/* Load the real review-stats.js and adapter into a sandbox with a controllable fetch. */
function sandbox(fetchImpl) {
  const win = { fetch: fetchImpl, AbortController, setTimeout, clearTimeout };
  const ctx = vm.createContext({ window: win, ...win });
  vm.runInContext(read("data/review-stats.js"), ctx);
  vm.runInContext(read("scripts/reviews-data.js"), ctx);
  return win.TOHReviews;
}
const respond = (body, status = 200) => async () => new Response(typeof body === "string" ? body : JSON.stringify(body), { status });

test("snapshot keeps the real 2026-10-19 date and numbers", () => {
  const s = sandbox(respond({})).snapshot();
  assert.equal(s.source_checked_at, "2026-10-19");
  assert.equal(s.houses.tiny.count, 128);
  assert.equal(s.houses.ocean.count, 61);
  assert.equal(s.total.count, 189);
  assert.equal(s.version, "snapshot:2026-10-19");
  assert.equal(s.quotes, null);
});

test("load returns the validated dataset and drops unknown fields", async () => {
  const raw = fixture();
  raw.houses.tiny.private = "x";
  raw.quotes.tiny[0].last_name = "Secret";
  raw.houses.tiny.by_platform.airbnb.secret = "x";
  raw.quotes.tiny[0].response = "host reply";
  const R = sandbox(respond(raw));
  const d = await R.load();
  assert.equal(d.version, raw.version);
  assert.equal(d.total.count, 202);
  assert.equal(d.quotes.tiny.length, 6);
  assert.equal(d.quotes.ocean.length, 6);
  assert.ok(!("last_name" in d.quotes.tiny[0]) && !("response" in d.quotes.tiny[0]));
  assert.ok(!("private" in d.houses.tiny) && !("by_platform" in d.houses.tiny));
  assert.ok(!JSON.stringify(d).includes("photo_url"));
});

for (const [name, mutate] of [
  ["wrong schema", d => { d.schema = 2; }],
  ["no version", d => { delete d.version; }],
  ["bad source_checked_at", d => { d.source_checked_at = "yesterday"; }],
  ["house missing", d => { delete d.houses.ocean; }],
  ["rating out of range", d => { d.houses.tiny.rating_avg = 7; }],
  ["total missing", d => { delete d.total; }]
]) {
  test(`load → null for ${name}`, async () => {
    const d = fixture(); mutate(d);
    assert.equal(await sandbox(respond(d)).load(), null);
  });
}

test("load → null on 503, malformed body, network error", async () => {
  assert.equal(await sandbox(respond({}, 503)).load(), null);
  assert.equal(await sandbox(respond("<html>")).load(), null);
  assert.equal(await sandbox(async () => { throw new TypeError("offline"); }).load(), null);
});

test("load aborts after the 2.5 s timeout", async () => {
  const R = sandbox((url, { signal }) => new Promise((_, reject) => signal.addEventListener("abort", () => reject(new Error("aborted")))));
  const t0 = Date.now();
  assert.equal(await R.load(), null);
  const ms = Date.now() - t0;
  assert.ok(ms >= 2400 && ms < 3500, `took ${ms} ms`);
});

test("quotes: original in the visitor's language, else the translation with the original behind it", async () => {
  const R = sandbox(respond(fixture()));
  const d = await R.load();
  const de = R.quotes(d, "tiny", "de");
  assert.equal(de[0].name, "Lotta");
  assert.equal(de[0].original, null);                       // Lotta's review is German
  assert.match(de[0].text, /^Wir hatten einen fantastischen Aufenthalt/);
  const da = R.quotes(d, "tiny", "da");
  assert.equal(da[0].text, fixture().quotes.tiny[0].translations.da);
  assert.match(da[0].original, /^Wir hatten/);
  assert.equal(da[0].originalLang, "de");
  const sandra = da.find(q => q.name === "Sandra");          // Danish original → shown as-is in DA
  assert.equal(sandra.original, null);
  assert.equal(R.quotes(d, "tiny", "en").find(q => q.name === "Sandra").original.slice(0, 5), sandra.text.slice(0, 5));
});

test("quotes: no text in the visitor's language → quote skipped", async () => {
  const raw = fixture();
  delete raw.quotes.ocean[3].translations.de;               // Maarten (nl) loses DE
  delete raw.quotes.ocean[1].translations.da;               // Mark (en) loses DA
  const R = sandbox(respond(raw));
  const d = await R.load();
  const names = lang => R.quotes(d, "ocean", lang).map(q => q.name);
  assert.equal(names("en").length, 6);
  assert.ok(!names("de").includes("Maarten") && names("de").length === 5);
  assert.ok(!names("da").includes("Mark") && names("da").length === 5);
  assert.equal(R.quotes(d, "ocean", "en").find(q => q.name === "Maarten").originalLang, "nl");
});

test("quotes: never exposes host replies", async () => {
  const raw = fixture();
  raw.quotes.tiny[0].response = "HOST REPLY";
  const R = sandbox(respond(raw));
  const d = await R.load();
  for (const lang of ["da", "en", "de"]) assert.ok(!JSON.stringify(R.quotes(d, "tiny", lang)).includes("HOST REPLY"));
});

test("quotes: without dataset quotes the house file reviews are used, flagged Danish-only outside DA", () => {
  const R = sandbox(respond({}));
  const fallback = [{ name: "Roger", date: "2026-09", context: "x", rating: 5, lang: "da", text: "Dansk tekst" }];
  const snap = R.snapshot();
  const da = R.quotes(snap, "tiny", "da", fallback);
  const en = R.quotes(snap, "tiny", "en", fallback);
  assert.deepEqual([da[0].text, da[0].danishOnly, da[0].month], ["Dansk tekst", false, "2026-09"]);
  assert.equal(en[0].danishOnly, true);
});

test("airbnbUrl: reviews page, .dk for Danish and .com for EN/DE", () => {
  const R = sandbox(respond({}));
  assert.equal(R.airbnbUrl("tiny", "da"), "https://www.airbnb.dk/rooms/644138955267919633/reviews");
  assert.equal(R.airbnbUrl("ocean", "en"), "https://www.airbnb.com/rooms/1515234210652620750/reviews");
  assert.equal(R.airbnbUrl("ocean", "de"), "https://www.airbnb.com/rooms/1515234210652620750/reviews");
});

test("fmtDate shows the dataset's calendar day, not the visit time", () => {
  const R = sandbox(respond({}));
  assert.equal(R.fmtDate("2026-10-19", "en-GB"), "19 Oct 2026");
  assert.equal(R.fmtDate("2026-11-23T10:43:47.266Z", "en-GB"), "23 Nov 2026");
  assert.equal(R.fmtDate("2026-11-22T23:30:00Z", "en-GB"), "23 Nov 2026"); // Danish local day
});

/* Thy Oak Houses preview Worker.
   Static assets are served exactly as before; the only path that runs this script first is
   /data/reviews.json (wrangler.preview.jsonc → assets.run_worker_first), which is read from the
   private R2 bucket bound as REVIEWS. Contract: Mainframe 98_WORKFLOWS/toh-hospitable-switch/REVIEW_AUTO_UPDATE_PLAN.md §5. */

const REVIEWS_PATH = "/data/reviews.json";
const CURRENT_KEY = "reviews/current.json";

const jsonHeaders = extra => ({
  "Content-Type": "application/json",
  "X-Robots-Tag": "noindex",
  "X-Content-Type-Options": "nosniff",
  ...extra
});

const unavailable = () =>
  new Response(JSON.stringify({ error: "reviews_unavailable" }), {
    status: 503,
    headers: jsonHeaders({ "Cache-Control": "no-store", "Retry-After": "60" })
  });

async function serveReviews(request, env) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD", "X-Robots-Tag": "noindex" } });
  }
  let text, version;
  try {
    const object = await env.REVIEWS.get(CURRENT_KEY);
    if (!object) return unavailable();
    text = await object.text();
    version = JSON.parse(text).version;
  } catch {
    return unavailable();
  }
  if (typeof version !== "string" || !version) return unavailable();

  const etag = `"${version}"`;
  const headers = jsonHeaders({
    "Cache-Control": "public, max-age=300, stale-while-revalidate=86400",
    ETag: etag
  });
  if ((request.headers.get("If-None-Match") || "").split(",").some(v => v.trim().replace(/^W\//, "") === etag)) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(request.method === "HEAD" ? null : text, { status: 200, headers });
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === REVIEWS_PATH) return serveReviews(request, env);
    return env.ASSETS.fetch(request);
  }
};

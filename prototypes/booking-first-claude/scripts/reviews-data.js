/* Thy Oak Houses — review data adapter. The only place the pages read review numbers and quotes from.
   Contract: Mainframe 98_WORKFLOWS/toh-hospitable-switch/REVIEW_AUTO_UPDATE_PLAN.md §4 + §6.

     TOHReviews.snapshot()   sync. Dataset-shaped fallback built from data/review-stats.js (real date 2026-10-19).
     TOHReviews.load()       fetches /data/reviews.json (2.5 s timeout, schema checked) → dataset, or null.
                             Never throws: slow, offline, 503 or malformed all resolve to null so the page keeps its snapshot.
     TOHReviews.quotes(data, houseId, lang, fallback)   quotes in the visitor's language.
     TOHReviews.airbnbUrl(houseId, lang) · mentions(houseId) · fmtDate(iso, locale)

   Only allowlisted fields are copied out of the dataset, so host replies and any other extra key never reach the page. */
(() => {
  "use strict";
  const SCHEMA = 1, URL_PATH = "/data/reviews.json", TIMEOUT_MS = 2500, HOUSES = ["tiny", "ocean"];
  const RS = window.REVIEW_STATS || {};

  const isNum = n => typeof n === "number" && Number.isFinite(n);
  const isStr = s => typeof s === "string" && s !== "";

  /* Snapshot: numbers and date exactly as review-stats.js states them. The total is the count-weighted mean of the
     two house ratings, which are rounded at source, so it is only as exact as the snapshot itself; the dataset replaces it. */
  function snapshot() {
    const houses = {};
    for (const id of HOUSES) {
      const s = RS[id] || {};
      houses[id] = { count: s.count ?? null, rating_avg: s.rating ?? null, updated: s.updated || null };
    }
    const count = HOUSES.reduce((n, id) => n + (houses[id].count || 0), 0);
    const rating = count ? HOUSES.reduce((n, id) => n + (houses[id].rating_avg || 0) * (houses[id].count || 0), 0) / count : null;
    const dates = HOUSES.map(id => houses[id].updated).filter(Boolean).sort();
    return {
      schema: SCHEMA,
      version: `snapshot:${dates[0] || "none"}`,
      source: RS.source || "Airbnb",
      source_checked_at: dates[0] || null,
      houses,
      total: { count: count || null, rating_avg: rating },
      quotes: null,
      isSnapshot: true
    };
  }

  const cleanQuote = q => {
    if (!q || !isStr(q.first_name) || !isStr(q.text) || !isStr(q.lang) || !isNum(q.rating)) return null;
    const translations = {};
    if (q.translations && typeof q.translations === "object") {
      for (const k of Object.keys(q.translations)) if (isStr(q.translations[k])) translations[k] = q.translations[k];
    }
    return { id: String(q.id ?? ""), first_name: q.first_name, stay_month: /^\d{4}-\d{2}$/.test(q.stay_month || "") ? q.stay_month : null, rating: q.rating, lang: q.lang, text: q.text, translations };
  };

  /* Returns the cleaned dataset, or null when it does not meet the schema. */
  function validate(raw) {
    if (!raw || typeof raw !== "object" || raw.schema !== SCHEMA || !isStr(raw.version)) return null;
    if (!isStr(raw.source_checked_at) || Number.isNaN(Date.parse(raw.source_checked_at))) return null;
    const ok = h => h && Number.isInteger(h.count) && h.count > 0 && isNum(h.rating_avg) && h.rating_avg >= 0 && h.rating_avg <= 5;
    if (!raw.houses || !HOUSES.every(id => ok(raw.houses[id])) || !ok(raw.total)) return null;
    const houses = {};
    for (const id of HOUSES) houses[id] = { count: raw.houses[id].count, rating_avg: raw.houses[id].rating_avg, updated: raw.houses[id].updated || null };
    let quotes = null;
    if (raw.quotes && typeof raw.quotes === "object") {
      quotes = {};
      for (const id of HOUSES) quotes[id] = (Array.isArray(raw.quotes[id]) ? raw.quotes[id] : []).map(cleanQuote).filter(Boolean);
    }
    return {
      schema: SCHEMA, version: raw.version, source: isStr(raw.source) ? raw.source : "Airbnb",
      source_checked_at: raw.source_checked_at, houses, total: { count: raw.total.count, rating_avg: raw.total.rating_avg }, quotes, isSnapshot: false
    };
  }

  async function load() {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(URL_PATH, { signal: ctl.signal, headers: { Accept: "application/json" } });
      if (!res.ok) return null;
      return validate(await res.json());
    } catch (e) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  /* Quotes to render for one house in the visitor's language.
     Dataset quotes: original shown when it is already in the visitor's language, otherwise the translation for that
     language (original one click away); no translation → the quote is skipped for that language.
     No dataset quotes for the house → the hand-picked L.reviews (Danish only) from the house data file are used;
     in EN/DE those carry `danishOnly` so the page can say so per quote instead of silently switching language. */
  function quotes(data, houseId, lang, fallback) {
    const list = data && data.quotes && data.quotes[houseId];
    if (list && list.length) {
      return list.flatMap(q => {
        const same = q.lang === lang;
        const shown = same ? q.text : q.translations[lang];
        if (!shown) return [];
        return [{ name: q.first_name, month: q.stay_month, rating: q.rating, context: null, text: shown, original: same ? null : q.text, originalLang: q.lang, danishOnly: false }];
      });
    }
    return (fallback || []).map(r => {
      const translated = r.lang !== "da" && r.translation;
      return { name: r.name, month: r.date, rating: r.rating, context: r.context || null, text: translated ? r.translation : r.text, original: translated ? r.text : null, originalLang: r.lang, danishOnly: lang !== "da" };
    });
  }

  const roomId = id => ((RS[id] || {}).url || "").match(/\/rooms\/(\d+)/)?.[1];
  /* Direct link to a listing's reviews: airbnb.dk for Danish, airbnb.com for EN/DE. */
  const airbnbUrl = (id, lang) => `https://${lang === "da" ? "www.airbnb.dk" : "www.airbnb.com"}/rooms/${roomId(id)}/reviews`;
  const mentions = id => (RS[id] || {}).mentions || null;

  /* Date-only strings are shown as that calendar day; full timestamps in Danish local time, so a 05:30 sync never shows the day before. */
  function fmtDate(iso, locale) {
    if (!iso) return "";
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(iso);
    const d = new Date(dateOnly ? `${iso}T12:00:00Z` : iso);
    return d.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric", timeZone: dateOnly ? "UTC" : "Europe/Copenhagen" });
  }

  window.TOHReviews = { snapshot, load, validate, quotes, airbnbUrl, mentions, fmtDate };
})();

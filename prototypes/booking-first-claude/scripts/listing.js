/* Thy Oak Houses — booking-first prototype v3 (Claude variant)
   Renders one listing page from window.LISTING (data/*.js) so Tiny and Ocean
   stay structurally identical, then wires the behaviour: big photo + strip,
   photo tour + viewer, sticky section nav, date/guest popovers, inline
   calendar, mobile bottom bar and booking sheet.

   Booking-engine boundary: everything price/availability goes through
   `BookingEngine` below. Replace that object with Lodgify / Hospitable. */

(() => {
  "use strict";
  const { tr } = I18N;
  const L0 = window.LISTING;
  const L = L0 && I18N.localize(L0, (window.LISTING_EN || {})[L0.id], (window.LISTING_DE || {})[L0.id]); // English, then German overrides merge onto the Danish data
  const app = document.getElementById("app");
  if (!L || !app) return;

  /* ---------------- Icons (24px outline) ---------------- */
  const ICONS = {
    door: '<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.56v16.16a1 1 0 0 1-1.24.97L5 20V5.56a2 2 0 0 1 1.52-1.94l4-1A2 2 0 0 1 13 4.56z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    waves: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
    stairs: '<path d="M3 21h5v-5h5v-5h5V6h3"/><path d="M3 21V3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
    oven: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M7 6h.01M11 6h.01"/><rect x="7" y="12" width="10" height="6" rx="1"/>',
    fridge: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 10h14"/><path d="M9 5v2M9 13v3"/>',
    coffee: '<path d="M10 2v2M14 2v2M6 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/>',
    table: '<path d="M3 8h18"/><path d="M5 8v12M19 8v12"/><path d="M5 14h14"/>',
    bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.68 3 4 3.68 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M10 5 8 7"/><path d="M2 12h20"/><path d="M7 19v2M17 19v2"/>',
    wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17v4M17 19h4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    shirt: '<path d="M20.4 6.6 16 4a4 4 0 0 1-8 0L3.6 6.6a1 1 0 0 0-.5 1.2l1 3a1 1 0 0 0 1.2.6L7 11v9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-9l1.7.4a1 1 0 0 0 1.2-.6l1-3a1 1 0 0 0-.5-1.2z"/>',
    wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.86a10 10 0 0 1 14 0"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/>',
    laptop: '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
    tv: '<rect x="2" y="7" width="20" height="15" rx="2"/><path d="m17 2-5 5-5-5"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    baby: '<path d="M9 12h.01M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
    plug: '<path d="M12 22v-5"/><path d="M9 8V2M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
    snowflake: '<path d="M2 12h20M12 2v20"/><path d="m20 16-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"/>',
    thermo: '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/>',
    alarm: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M7.5 8h.01M16.5 8h.01"/>',
    extinguisher: '<path d="M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5"/><path d="M18 3h-3"/><path d="M11 3a6 6 0 0 0-6 6v11"/><path d="M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2z"/>',
    firstaid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8M8 12h8"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    tree: '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0z"/><path d="M7 16v6M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    washer: '<rect x="3" y="2" width="18" height="20" rx="2"/><path d="M3 6h3M17 6h.01"/><circle cx="12" cy="13" r="5"/><path d="M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    star: '<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/>',
    pin: '<path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    nopets: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    medal: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    calx: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m14 14-4 4M10 14l4 4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    dot: '<circle cx="12" cy="12" r="2"/>'
  };
  const ic = (name, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.dot}</svg>`;
  const starFill = () => '<svg class="star-fill" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  const stars = n => Array.from({ length: n }, starFill).join("");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------------- Dates ---------------- */
  const pad = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const nights = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
  const TODAY = iso(new Date());
  const fmtShort = s => parse(s).toLocaleDateString(I18N.locale, { day: "numeric", month: "numeric", year: "numeric" });
  const fmtMed = s => parse(s).toLocaleDateString(I18N.locale, { day: "numeric", month: "short", year: "numeric" });
  const fmtLong = s => parse(s).toLocaleDateString(I18N.locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const fmtKr = n => tr(n.toLocaleString("da-DK") + " kr.", "DKK " + n.toLocaleString("en-GB"), n.toLocaleString("de-DE") + " DKK");
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const NIGHT = [tr("nat", "night", "Nacht"), tr("nætter", "nights", "Nächte")], GUEST = [tr("gæst", "guest", "Gast"), tr("gæster", "guests", "Gäste")];

  /* ---------------- Booking engine (prototype mock) ----------------
     Contract:
       isBlocked(isoDate) → boolean               night not bookable
       quote({propertyId, arrival, departure, guests})
         → Promise<{status:"available", total, nights, feesNote, demo}>
         | Promise<{status:"unavailable"}>        rejects on engine failure
     Force states: ?engine=fail | slow | unavailable */
  const params = new URLSearchParams(location.search);
  const BookingEngine = {
    isBlocked(ds) { const d = parse(ds).getDate(); return d >= 10 && d <= 14; }, // DEMO
    quote(req) {
      const mode = params.get("engine");
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (mode === "fail") return reject(new Error("engine_unreachable"));
          if (mode === "unavailable") return resolve({ status: "unavailable" });
          const n = nights(req.arrival, req.departure);
          // DEMO ONLY — not a real price.
          resolve({ status: "available", nights: n, total: Math.round((n * 1000 + 450) / 50) * 50, feesNote: tr("inkl. gebyrer", "incl. fees", "inkl. Gebühren"), demo: true });
        }, mode === "slow" ? 2600 : 900);
      });
    }
  };

  /* ---------------- State ---------------- */
  const S = { start: null, end: null, adults: 1, children: 0, quote: null, loading: false, error: null, qid: 0, note: "" };
  const guests = () => S.adults + S.children;
  const other = L.id === "tiny" ? { name: "Ocean Oak House", href: "../ocean/" } : { name: "Tiny Oak House", href: "../tiny/" };
  const amenCount = L.amenities.reduce((n, g) => n + g.items.length, 0);

  /* Reviews: numbers, date and quotes come from the TOHReviews adapter (scripts/reviews-data.js): the snapshot first,
     the live dataset when it differs. "Gæster nævner" topics stay in data/review-stats.js. */
  const R = window.TOHReviews;
  let data = R.snapshot();
  document.documentElement.dataset.reviewsVersion = data.version;
  const dec = I18N.dec;
  const LANGS = tr({ da: "dansk", de: "tysk", en: "engelsk", nl: "hollandsk", sv: "svensk", no: "norsk" }, { da: "Danish", de: "German", en: "English", nl: "Dutch", sv: "Swedish", no: "Norwegian" }, { da: "Dänischen", de: "Deutschen", en: "Englischen", nl: "Niederländischen", sv: "Schwedischen", no: "Norwegischen" });
  /* Airbnb "guests mention" topics (review-stats.js is machine-written, Danish). */
  const MENTIONS = { "Indendørsområder": ["Indoor spaces", "Innenbereiche"], "Gæstfrihed": ["Hospitality", "Gastfreundschaft"], "Indretning": ["Decor", "Einrichtung"], "Beliggenhed": ["Location", "Lage"], "Renhed": ["Cleanliness", "Sauberkeit"], "Komfort": ["Comfort", "Komfort"], "Faciliteter": ["Amenities", "Ausstattung"] };
  const mention = t => { const m = MENTIONS[t] || []; return tr(t, m[0] || t, m[1]); };
  const monthYear = ym => (ym ? parse(ym + "-01").toLocaleDateString(I18N.locale, { month: "long", year: "numeric" }) : null);
  const initials = name => name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  function reviewHTML(r, i) {
    const when = monthYear(r.month);
    return `<figure class="review">
      <header class="review__who">
        <span class="review__mono" aria-hidden="true">${esc(initials(r.name))}</span>
        <span><strong>${esc(r.name)}</strong><span>${when ? esc(when) : `<span class="missing">${tr("dato mangler", "date missing", "Datum fehlt")}</span>`}${r.context ? ` · ${esc(r.context)}` : ""}</span></span>
      </header>
      ${r.rating ? `<div class="stars" role="img" aria-label="${r.rating} ${tr("ud af 5 stjerner", "out of 5 stars", "von 5 Sternen")}">${stars(r.rating)}${r.rating < 5 ? `<span class="stars__off">${stars(5 - r.rating)}</span>` : ""}</div>` : ""}
      <blockquote class="review__text" data-rv-box="${i}"><p data-rv="${i}">${esc(r.text)}</p></blockquote>
      <button type="button" class="text-btn review__more" data-rv-more="${i}" aria-expanded="false" hidden>${tr("Læs mere", "Read more", "Mehr lesen")}</button>
      ${r.original ? `<button type="button" class="text-btn rv-toggle" data-rv-toggle="${i}" aria-pressed="false">${translatedLabel(r)}</button>` : ""}
      <footer class="review__src">${r.danishOnly ? `<span class="review__lang">${tr("", "Original in Danish", "Original auf Dänisch")}</span>` : ""}<a href="${R.airbnbUrl(L.id, I18N.lang)}" target="_blank" rel="noopener">Airbnb ↗</a></footer>
    </figure>`;
  }
  const translatedLabel = r => `${tr("Oversat fra", "Translated from", "Übersetzt aus dem")} ${LANGS[r.originalLang] || r.originalLang} · ${tr("Vis original", "Show original", "Original anzeigen")}`;

  /* The review spots: rating link in the facts line and the whole #anmeldelser section. Both are redrawn if the live dataset differs. */
  let Q = [];
  const ratingLink = () => `${starFill()}${dec(data.houses[L.id].rating_avg, 2)} · <span>${data.houses[L.id].count} ${tr("anmeldelser", "reviews", "Bewertungen")}</span>`;
  function reviewsSection() {
    const h = data.houses[L.id], mentions = R.mentions(L.id);
    Q = R.quotes(data, L.id, I18N.lang, L0.reviews);
    return `
      <h2 id="h-rev">${tr("Anmeldelser", "Reviews", "Bewertungen")}</h2>
      <div class="rev-head">
        <p class="rev-score"><strong>${dec(h.rating_avg, 2)}</strong><span><span class="stars" aria-label="${dec(h.rating_avg, 2)} ${tr("ud af 5", "out of 5", "von 5")}">${stars(5)}</span><span>${h.count} ${tr("anmeldelser fra gæster", "reviews from guests", "Bewertungen von Gästen")}</span></span></p>
        ${mentions ? `<div class="rev-mentions"><p class="sub">${tr("Oftest nævnt af gæsterne", "Most often mentioned by guests", "Von den Gästen am häufigsten genannt")}</p><ul>${mentions.map(([t, n]) => `<li>${esc(mention(t))} <span>${n}</span></li>`).join("")}</ul></div>` : ""}
      </div>
      <div class="reviews">${Q.map(reviewHTML).join("")}</div>
      <p class="rev-disclosure">${tr("Udvalgte anmeldelser fra gæster.", "Selected reviews from guests.", "Ausgewählte Bewertungen von Gästen.")} ${data.source_checked_at ? tr(`Samlet bedømmelse og antal er opdateret ${R.fmtDate(data.source_checked_at, I18N.locale)}.`, `Overall rating and count updated ${R.fmtDate(data.source_checked_at, I18N.locale)}.`, `Gesamtbewertung und Anzahl aktualisiert am ${R.fmtDate(data.source_checked_at, I18N.locale)}.`) : `<span class="missing">${tr("tal ikke verificeret", "figures not verified", "Zahlen nicht verifiziert")}</span>`} <a href="${R.airbnbUrl(L.id, I18N.lang)}" target="_blank" rel="noopener">${tr(`Læs alle ${h.count} anmeldelser på Airbnb ↗`, `Read all ${h.count} reviews on Airbnb ↗`, `Alle ${h.count} Bewertungen auf Airbnb lesen ↗`)}</a></p>
    `;
  }

  /* ---------------- Render page ---------------- */
  const P = L.photos;
  const thumbs = P.slice(0, 5);
  const [storyA, storyB] = [L.description[2], L.description[3]];
  app.innerHTML = `
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="../"><img src="../assets/brand/logo-cream.png" alt="" width="32" height="41"><span>Thy Oak Houses<small>${I18N.s("brandSmall")}</small></span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${ic("menu", "ic--sm")}${I18N.s("menu")}</button>
    <nav id="site-nav" class="nav" aria-label="${I18N.s("navLabel")}">
      <a href="../tiny/"${L.id === "tiny" ? ' aria-current="page"' : ""}>Tiny Oak House</a>
      <a href="../ocean/"${L.id === "ocean" ? ' aria-current="page"' : ""}>Ocean Oak House</a>
      <a href="../#stedet">${I18N.s("navPlace")}</a>
      <a href="../#om-os">${I18N.s("navAbout")}</a>
      <div class="lang-switch lang-switch--menu" data-lang-slot></div>
    </nav>
    <div class="lang-switch lang-switch--bar" data-lang-slot></div>
  </div>
</header>

<div class="subnav" inert>
  <div class="wrap">
    <nav aria-label="${tr("På denne side", "On this page", "Auf dieser Seite")}">
      <a href="#billeder">${tr("Billeder", "Photos", "Fotos")}</a><a href="#sadan-bor-i">${tr("Sådan bor I", "How you'll stay", "So wohnt ihr")}</a><a href="#godt-at-vide">${tr("Godt at vide", "Good to know", "Gut zu wissen")}</a><a href="#faciliteter">${tr("Faciliteter", "Amenities", "Ausstattung")}</a><a href="#anmeldelser">${tr("Anmeldelser", "Reviews", "Bewertungen")}</a><a href="#beliggenhed">${tr("Beliggenhed", "Location", "Lage")}</a>
    </nav>
    <div class="subnav__cta"><p data-summary></p><button class="btn" type="button" data-opens-pop data-action="to-booking">${tr("Tjek ledighed", "Check availability", "Verfügbarkeit prüfen")}</button></div>
  </div>
</div>

<main id="main">
  <div class="wrap page">
    <div class="main-col">
      <div class="identity" id="billeder">
        <h1>${esc(L.name)}</h1>
        <p class="identity__place">${esc(L.place)}</p>
        <p class="identity__facts">${L.facts.map(f => `<span>${esc(f)}</span>`).join("")}<a class="rating" href="#anmeldelser" data-rev="rating">${ratingLink()}</a></p>
      </div>

      <section class="gallery" aria-label="${tr("Billeder af", "Photos of", "Fotos von")} ${esc(L.name)}">
        <div class="gallery__stage">
          <button type="button" class="gallery__open" aria-label="${tr("Vis billedet i fuld størrelse", "View the photo full size", "Foto in voller Größe anzeigen")}"><img src="${P[0].src}" alt="${esc(P[0].alt)}"></button>
          <button type="button" class="gallery__nav gallery__nav--prev" data-gnav="-1" aria-label="${tr("Forrige billede", "Previous photo", "Vorheriges Foto")}">${ic("chevL", "ic--sm")}</button>
          <button type="button" class="gallery__nav gallery__nav--next" data-gnav="1" aria-label="${tr("Næste billede", "Next photo", "Nächstes Foto")}">${ic("chevR", "ic--sm")}</button>
          <span class="gallery__count" aria-hidden="true">1 / ${P.length}</span>
        </div>
        <p class="visually-hidden" aria-live="polite" data-v="glive"></p>
        <div class="gallery__strip">
          ${thumbs.map((p, i) => `<button type="button" class="thumb" data-thumb="${i}" aria-label="${tr("Vis billede", "View photo", "Foto anzeigen")} ${i + 1}: ${esc(p.alt)}"><img src="${p.src}" alt="" loading="lazy"></button>`).join("")}
          <button type="button" class="see-all" data-tour="all">${ic("grid", "ic--sm")}${tr(`Se alle ${P.length} billeder`, `See all ${P.length} photos`, `Alle ${P.length} Fotos ansehen`)}</button>
        </div>
        <button type="button" class="btn-outline gallery__all-mobile" data-tour="all">${tr(`Se alle ${P.length} billeder`, `See all ${P.length} photos`, `Alle ${P.length} Fotos ansehen`)}</button>
      </section>

      <section class="section" id="vigtigste" aria-labelledby="h-vig">
        <h2 id="h-vig">${tr("Det vigtigste om huset", "The essentials", "Das Wichtigste zum Haus")}</h2>
        <p class="lead measure">${esc(L.intro)}</p>
        <p class="measure">${esc(L.description[0])}</p>
        <ul class="highlights">
          ${L.highlights.map(h => `<li class="highlight">${ic(h.icon)}<div><strong>${esc(h.title)}</strong><p>${esc(h.text)}</p></div></li>`).join("")}
        </ul>
      </section>

      <section class="section" id="sadan-bor-i" aria-labelledby="h-sleep">
        <h2 id="h-sleep">${tr("Sådan bor I", "How you'll stay", "So wohnt ihr")}</h2>
        <div class="sleep">
          ${L.sleep.map(s => `<div class="sleep__card"><figure>${s.photo ? `<img src="${s.photo}" alt="" loading="lazy">` : ic(s.icon || "bed", "ic--lg")}</figure><strong>${esc(s.title)}</strong><p class="sub">${esc(s.beds)}${s.note ? ` · ${esc(s.note)}` : ""}</p></div>`).join("")}
        </div>
        <p class="measure">${esc(L.description[1])}</p>
      </section>

      <section class="section" id="godt-at-vide" aria-labelledby="h-know">
        <h2 id="h-know">${tr("Godt at vide", "Good to know", "Gut zu wissen")}</h2>
        <div class="notice">${ic(L.notice.icon)}<div><strong>${esc(L.notice.title)}</strong><p>${esc(L.notice.text)}</p></div></div>
        ${L.situationMap ? `<figure class="situation-map">
          <img src="${L.situationMap.src}" alt="${esc(L.situationMap.alt)}" loading="lazy" decoding="async">
          <figcaption><strong>${esc(L.situationMap.title)}</strong><span>${esc(L.situationMap.caption)}</span></figcaption>
        </figure>` : ""}
        <div class="know">
          <ul>${L.rules.map(([i, t]) => `<li>${ic(i)}<span>${esc(t)}</span></li>`).join("")}</ul>
          <ul>${L.safety.map(([i, t]) => `<li>${ic(i)}<span>${esc(t)}</span></li>`).join("")}<li>${ic("calx")}<span>${tr("Afbestilling vises ved booking", "Cancellation terms are shown when you book", "Stornierungsbedingungen werden bei der Buchung angezeigt")} <span class="missing">${tr("mangler", "missing", "fehlt")}</span></span></li></ul>
        </div>
      </section>

      <section class="section" id="faciliteter" aria-labelledby="h-amen">
        <h2 id="h-amen">${tr("Faciliteter", "Amenities", "Ausstattung")}</h2>
        <ul class="amen-grid">${L.amenitiesTop.map(([i, t]) => `<li>${ic(i)}<span>${esc(t)}</span></li>`).join("")}</ul>
        <button type="button" class="btn-outline" data-modal="m-amen">${tr(`Vis alle ${amenCount} faciliteter`, `Show all ${amenCount} amenities`, `Alle ${amenCount} Ausstattungsmerkmale anzeigen`)}</button>
      </section>

      <section class="section" id="oplevelsen" aria-labelledby="h-story">
        <div class="story">
          <div>
            <p class="eyebrow">${tr("Oplevelsen", "The experience", "Das Erlebnis")}</p>
            <h2 id="h-story">${esc(L.story.title)}</h2>
            <div class="prose"><p>${esc(storyA)}</p><p>${esc(storyB)}</p></div>
            <blockquote>“${esc(L.story.quote)}”</blockquote>
          </div>
          <img src="${L.story.image}" alt="${esc(L.story.alt)}" loading="lazy">
        </div>
      </section>
    </div>

    <aside class="rail" id="book" aria-labelledby="book-title">
      <div class="rail__sticky">
        <div class="rail__head"><h2 id="book-title">${tr("Book dit ophold", "Book your stay", "Euren Aufenthalt buchen")}</h2><button type="button" class="sheet-close" data-action="close-sheet" aria-label="${tr("Luk", "Close", "Schließen")}">${ic("x", "ic--sm")}</button></div>
        <!-- BOOKING SLOT — engine boundary. Everything inside #booking is owned by the booking engine. -->
        <div class="bk-card" id="booking">
          <div class="bk-head" aria-live="polite"></div>
          <div class="bk-box">
            <div class="bk-dates">
              <button type="button" class="bk-cell" data-open="dates" aria-expanded="false" aria-controls="pop-dates" aria-describedby="bk-dates-error"><span class="bk-label">${tr("Ankomst", "Check-in", "Anreise")}</span><span class="bk-val" data-v="start"></span></button>
              <button type="button" class="bk-cell" data-open="dates" aria-expanded="false" aria-controls="pop-dates" aria-describedby="bk-dates-error"><span class="bk-label">${tr("Afrejse", "Check-out", "Abreise")}</span><span class="bk-val" data-v="end"></span></button>
            </div>
            <button type="button" class="bk-cell bk-cell--guests" data-open="guests" aria-expanded="false" aria-controls="pop-guests"><span><span class="bk-label">${tr("Gæster", "Guests", "Gäste")}</span><span class="bk-val has-value" data-v="guests"></span></span>${ic("chevDown", "ic--sm")}</button>
          </div>
          <p class="bk-error" id="bk-dates-error" role="alert"></p>

          <div class="bk-pop bk-pop--dates" id="pop-dates" data-pop="dates" role="group" aria-labelledby="pop-dates-title" hidden>
            <div class="bk-pop__head"><strong id="pop-dates-title"></strong><span class="sub" data-v="range"></span></div>
            <div data-cal="card"></div>
            <div class="cal-foot"><span class="note"><i>12</i> ${tr("Optaget (demo)", "Unavailable (demo)", "Belegt (Demo)")}</span><span><button type="button" class="text-btn" data-action="clear">${tr("Ryd datoer", "Clear dates", "Daten löschen")}</button> <button type="button" class="btn" style="height:36px;padding:0 16px;font-size:14px" data-action="close-pop">${tr("Luk", "Close", "Schließen")}</button></span></div>
          </div>
          <div class="bk-pop bk-pop--guests" id="pop-guests" data-pop="guests" role="group" aria-label="${tr("Gæster", "Guests", "Gäste")}" hidden>
            <div class="guest-row"><div><strong>${tr("Voksne", "Adults", "Erwachsene")}</strong><span class="sub">${tr("Fra 13 år", "Age 13+", "Ab 13 Jahren")}</span></div><div class="stepper"><button type="button" data-step="adults:-1" aria-label="${tr("Færre voksne", "Fewer adults", "Weniger Erwachsene")}">${ic("minus", "ic--xs")}</button><output data-v="adults" aria-live="polite"></output><button type="button" data-step="adults:1" aria-label="${tr("Flere voksne", "More adults", "Mehr Erwachsene")}">${ic("plus", "ic--xs")}</button></div></div>
            <div class="guest-row"><div><strong>${tr("Børn", "Children", "Kinder")}</strong><span class="sub">${tr("2–12 år", "Age 2–12", "2–12 Jahre")}</span></div><div class="stepper"><button type="button" data-step="children:-1" aria-label="${tr("Færre børn", "Fewer children", "Weniger Kinder")}">${ic("minus", "ic--xs")}</button><output data-v="children" aria-live="polite"></output><button type="button" data-step="children:1" aria-label="${tr("Flere børn", "More children", "Mehr Kinder")}">${ic("plus", "ic--xs")}</button></div></div>
            <p class="guest-cap" data-v="cap"></p>
            <div class="pop-actions"><button type="button" class="text-btn" data-action="close-pop">${tr("Luk", "Close", "Schließen")}</button></div>
          </div>

          <button type="button" class="btn btn--block" data-action="primary" data-opens-pop></button>
          <p class="bk-note" data-v="note" aria-live="polite"></p>
        </div>
        <p class="rail__foot">${ic("shield", "ic--sm")}${tr("Book direkte hos Brian &amp; Mona", "Book direct with Brian &amp; Mona", "Direkt bei Brian &amp; Mona buchen")}</p>
        <p class="rail__demo">${tr("Prototype: 10.–14. i hver måned er optaget", "Prototype: the 10th–14th of every month is unavailable", "Prototyp: Der 10.–14. jedes Monats ist belegt")} · <a href="?engine=fail">${tr("engine-fejl", "engine error", "Engine-Fehler")}</a> · <a href="?engine=slow">${tr("langsom", "slow", "langsam")}</a> · <a href="?">${tr("normal", "normal", "normal")}</a></p>
      </div>
    </aside>
  </div>

  <div class="wrap">
    <section class="band" id="anmeldelser" aria-labelledby="h-rev">${reviewsSection()}</section>

    <section class="band" id="beliggenhed" aria-labelledby="h-loc">
      <div class="location">
        <div class="map-wrap">
          <div class="map" id="house-map" role="img" aria-label="${esc(L.map.title)}"></div>
          <span class="map-note">${esc(L.name)} · ${esc(L.place)}</span>
        </div>
        <div>
          <h2 id="h-loc">${tr("Beliggenhed", "Location", "Lage")}</h2>
          <p style="margin:-8px 0 12px">${esc(L.mapIntro)}</p>
          <ul class="places">${L.places.map(([i, n, d]) => `<li>${ic(i)}<div><strong>${esc(n)}</strong><span>${esc(d)}</span></div></li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <section class="band" id="vaerter" aria-labelledby="h-host">
      <div class="hosts">
        <img class="monogram" src="../assets/hosts/mona-brian-beach.jpg" alt="" loading="lazy">
        <div>
          <p class="eyebrow" style="margin-bottom:4px">${tr("Værterne", "Your hosts", "Eure Gastgeber")}</p>
          <h2 id="h-host">Brian &amp; Mona</h2>
          <p class="measure">${esc(L.hostLine)} ${tr("Superhost på Airbnb.", "Superhost on Airbnb.", "Superhost auf Airbnb.")}</p>
        </div>
        <a class="btn-outline" href="https://wa.me/4525882558" rel="noopener">${tr("Skriv til os på WhatsApp", "Message us on WhatsApp", "Schreibt uns auf WhatsApp")}</a>
      </div>
    </section>

    <section class="final" aria-labelledby="h-final">
      <h2 id="h-final">${tr("Klar til Thy?", "Ready for Thy?", "Bereit für Thy?")}</h2>
      <p>${tr("Vælg datoer og antal gæster — så ser I samlet pris og ledighed med det samme.", "Choose your dates and number of guests — and you will see the total price and availability straight away.", "Wählt Reisedaten und Gästezahl — dann seht ihr sofort Gesamtpreis und Verfügbarkeit.")}</p>
      <button type="button" class="btn btn--light" data-opens-pop data-action="to-booking">${tr("Tjek ledighed", "Check availability", "Verfügbarkeit prüfen")}</button>
    </section>
  </div>
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div><a class="brand" href="../"><img src="../assets/brand/logo-cream.png" alt="" width="28" height="36"><span>Thy Oak Houses</span></a><p>${I18N.s("footBlurb")}</p></div>
      <div><h3>${I18N.s("footHouses")}</h3><ul><li><a href="../tiny/">Tiny Oak House</a></li><li><a href="../ocean/">Ocean Oak House</a></li></ul></div>
      <div><h3>${I18N.s("footAbout")}</h3><ul><li><a href="../#om-os">Brian &amp; Mona</a></li><li><a href="https://wa.me/4525882558" rel="noopener">${tr("Skriv til os på WhatsApp", "Message us on WhatsApp", "Schreibt uns auf WhatsApp")}</a></li></ul></div>
      <div><h3>${I18N.s("footPolicies")}</h3><ul><li><a href="../politikker/#afbestilling">${I18N.s("footCancel")}</a></li><li><a href="../politikker/#privatliv">${I18N.s("footPrivacy")}</a></li></ul></div>
    </div>
    <div class="legal"><span>© 2026 Thy Oak Houses</span><span>${I18N.s("footLegal")}</span></div>
  </div>
</footer>

<div class="mobile-bar">
  <p class="mobile-bar__info" data-summary></p>
  <button type="button" class="btn" data-action="open-sheet" data-opens-pop>${tr("Tjek ledighed", "Check availability", "Verfügbarkeit prüfen")}</button>
</div>
<div class="sheet-backdrop" data-action="close-sheet"></div>

<dialog class="modal" id="m-amen" aria-labelledby="m-amen-t">
  <div class="modal__head"><span class="sub">${esc(L.name)}</span><button type="button" class="icon-btn" data-close aria-label="${tr("Luk", "Close", "Schließen")}">${ic("x", "ic--sm")}</button></div>
  <div class="modal__body"><h2 id="m-amen-t">${tr("Faciliteter", "Amenities", "Ausstattung")}</h2>
    ${L.amenities.map(g => `<h3>${esc(g.group)}</h3><ul>${g.items.map(([i, t]) => `<li>${ic(i)}<span>${esc(t)}</span></li>`).join("")}</ul>`).join("")}
  </div>
</dialog>

<dialog class="modal tour" id="m-tour" aria-label="${tr("Alle billeder af", "All photos of", "Alle Fotos von")} ${esc(L.name)}">
  <div class="modal__head"><span class="sub">${esc(L.name)} · ${P.length} ${tr("billeder", "photos", "Fotos")}</span><button type="button" class="icon-btn" data-close aria-label="${tr("Luk", "Close", "Schließen")}">${ic("x", "ic--sm")}</button></div>
  <div class="tour__grid">${P.map((p, i) => `<button type="button" data-view="${i}" id="tour-${i}"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"></button>`).join("")}</div>
</dialog>

<dialog class="viewer" id="m-viewer" aria-label="${tr("Billedfremviser", "Photo viewer", "Fotoansicht")}">
  <div class="viewer__bar"><button type="button" class="viewer__close" data-close>${ic("x", "ic--sm")}${tr("Luk", "Close", "Schließen")}</button><span data-v="vcount" aria-live="polite"></span><span style="width:72px"></span></div>
  <div class="viewer__stage">
    <img alt="">
    <button type="button" class="viewer__nav viewer__nav--prev" data-vnav="-1" aria-label="${tr("Forrige billede", "Previous photo", "Vorheriges Foto")}">${ic("chevL", "ic--sm")}</button>
    <button type="button" class="viewer__nav viewer__nav--next" data-vnav="1" aria-label="${tr("Næste billede", "Next photo", "Nächstes Foto")}">${ic("chevR", "ic--sm")}</button>
  </div>
  <p class="viewer__caption" data-v="vcap"></p>
</dialog>

<div class="toast" role="status" aria-live="polite"></div>`;

  /* ---------------- Helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const card = $("#booking");
  const rail = $(".rail");
  const V = name => $$(`[data-v="${name}"]`);
  const isSheet = () => window.matchMedia("(max-width: 949px)").matches;
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let toastTimer;
  function toast(msg) {
    const t = $(".toast");
    t.textContent = msg; t.classList.add("is-visible");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2200);
  }

  /* ---------------- Nav toggle ---------------- */
  const toggle = $(".nav-toggle"), nav = $("#site-nav");
  toggle.addEventListener("click", () => { const o = nav.classList.toggle("is-open"); toggle.setAttribute("aria-expanded", String(o)); });

  /* ---------------- Calendar ---------------- */
  const calendars = [];
  function firstBlockedAfter(s) {
    for (let i = 1; i <= 366; i++) { const d = addDays(s, i); if (BookingEngine.isBlocked(d)) return d; }
    return null;
  }
  function dayState(ds) {
    const past = ds < TODAY, blocked = BookingEngine.isBlocked(ds);
    if (S.start && !S.end && ds > S.start) {
      const max = firstBlockedAfter(S.start);
      const disabled = past || (max !== null && ds > max);
      return { disabled, blocked: blocked && disabled };
    }
    return { disabled: past || blocked, blocked };
  }
  function monthHTML(y, m) {
    const offset = (new Date(y, m, 1).getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    const title = new Date(y, m, 1).toLocaleDateString(I18N.locale, { month: "long", year: "numeric" });
    let rows = "", row = "<tr>" + "<td></td>".repeat(offset), col = offset;
    for (let d = 1; d <= days; d++) {
      const ds = `${y}-${pad(m + 1)}-${pad(d)}`;
      const st = dayState(ds);
      const isS = ds === S.start, isE = ds === S.end;
      const td = [S.start && S.end && ds > S.start && ds < S.end && "in-range", isS && S.end && "range-start", isE && "range-end"].filter(Boolean).join(" ");
      const label = fmtLong(ds) + (st.blocked ? tr(", optaget", ", unavailable", ", belegt") : "") + (isS ? tr(", ankomst", ", check-in", ", Anreise") : "") + (isE ? tr(", afrejse", ", check-out", ", Abreise") : "");
      row += `<td class="${td}"><button type="button" class="day${st.blocked ? " is-blocked" : ""}${isS || isE ? " is-selected" : ""}" data-date="${ds}" aria-label="${label}"${isS || isE ? ' aria-pressed="true"' : ""}${st.disabled ? " disabled" : ""}>${d}</button></td>`;
      if (++col === 7) { rows += row + "</tr>"; row = "<tr>"; col = 0; }
    }
    if (col) rows += row + "<td></td>".repeat(7 - col) + "</tr>";
    const wd = tr(["ma", "ti", "on", "to", "fr", "lø", "sø"], ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]).map(w => `<th scope="col">${w}</th>`).join("");
    return `<div class="cal__month"><h3 class="cal__title">${title}</h3><table><thead><tr>${wd}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function renderCal(cal) {
    const n = cal.months();
    const now = parse(TODAY);
    const atStart = cal.y === now.getFullYear() && cal.m === now.getMonth();
    let months = "";
    for (let i = 0; i < n; i++) { const d = new Date(cal.y, cal.m + i, 1); months += monthHTML(d.getFullYear(), d.getMonth()); }
    cal.el.innerHTML = `<div class="cal" style="--months:${n}">
      <button type="button" class="cal__nav cal__nav--prev" data-nav="-1" aria-label="${tr("Forrige måned", "Previous month", "Vorheriger Monat")}"${atStart ? " disabled" : ""}>${ic("chevL", "ic--sm")}</button>
      <button type="button" class="cal__nav cal__nav--next" data-nav="1" aria-label="${tr("Næste måned", "Next month", "Nächster Monat")}">${ic("chevR", "ic--sm")}</button>
      <div class="cal__months">${months}</div></div>`;
  }
  function shift(cal, n) {
    const d = new Date(cal.y, cal.m + n, 1), now = parse(TODAY);
    if (d < new Date(now.getFullYear(), now.getMonth(), 1)) return false;
    cal.y = d.getFullYear(); cal.m = d.getMonth(); return true;
  }
  function makeCalendar(el, months) {
    const d = parse(S.start || TODAY);
    const cal = { el, months, y: d.getFullYear(), m: d.getMonth() };
    calendars.push(cal);
    el.addEventListener("click", e => {
      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) { shift(cal, +navBtn.dataset.nav); renderCal(cal); const again = $(`[data-nav="${navBtn.dataset.nav}"]`, el); if (again && !again.disabled) again.focus(); return; }
      const day = e.target.closest("[data-date]");
      if (day && !day.disabled) pickDate(day.dataset.date, cal);
    });
    el.addEventListener("keydown", e => {
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      const btn = e.target.closest("[data-date]");
      if (!btn || !step) return;
      e.preventDefault();
      let target = btn.dataset.date;
      for (let i = 0; i < 60; i++) {
        target = addDays(target, step);
        let t = $(`[data-date="${target}"]`, el);
        if (!t) { if (!shift(cal, step > 0 ? 1 : -1)) return; renderCal(cal); t = $(`[data-date="${target}"]`, el); }
        if (t && !t.disabled) { t.focus(); return; }
      }
    });
    renderCal(cal);
    return cal;
  }
  const renderCalendars = () => calendars.forEach(renderCal);

  function pickDate(ds, cal) {
    if (!S.start || S.end || ds <= S.start) { S.start = ds; S.end = null; }
    else S.end = ds;
    S.quote = null; S.error = null; S.note = "";
    renderCalendars(); renderBooking();
    const again = $(`[data-date="${ds}"]`, cal.el); if (again) again.focus();
    if (S.start && S.end) requestQuote();
  }

  makeCalendar($('[data-cal="card"]'), () => (isSheet() ? 1 : 2));

  /* ---------------- Quote ---------------- */
  function requestQuote() {
    const id = ++S.qid;
    S.loading = true; S.quote = null; S.error = null;
    renderBooking();
    BookingEngine.quote({ propertyId: L.id, arrival: S.start, departure: S.end, guests: guests() })
      .then(q => { if (id !== S.qid) return; if (q.status === "unavailable") S.error = "unavailable"; else S.quote = q; })
      .catch(() => { if (id === S.qid) S.error = "engine"; })
      .then(() => { if (id !== S.qid) return; S.loading = false; renderBooking(); });
  }

  /* ---------------- Booking card render ---------------- */
  function summaryHTML() {
    if (S.loading) return `<span class="spinner" aria-hidden="true"></span>${tr("Henter pris…", "Fetching price…", "Preis wird abgerufen…")}`;
    if (S.quote) return `<strong>${fmtKr(S.quote.total)} ${tr("i alt", "total", "gesamt")}</strong>${plural(S.quote.nights, ...NIGHT)} · ${tr("demo-pris", "demo price", "Demopreis")}`;
    if (S.start && S.end) return `<strong>${fmtMed(S.start)} – ${fmtMed(S.end)}</strong>${plural(guests(), ...GUEST)}`;
    return `<span>${tr("Tilføj datoer for priser", "Add dates for prices", "Reisedaten für Preise hinzufügen")}</span>`;
  }
  function headHTML() {
    if (S.loading) return `<p class="bk-big"><span class="spinner" aria-hidden="true"></span>${tr("Henter pris…", "Fetching price…", "Preis wird abgerufen…")}</p><p class="sub">${tr("Tjekker ledighed", "Checking availability", "Verfügbarkeit wird geprüft")}</p>`;
    if (S.error === "unavailable") return `<p class="bk-warn">${tr("Ikke ledigt i de valgte datoer", "Not available on the chosen dates", "Im gewählten Zeitraum nicht verfügbar")}</p><p class="sub">${tr("Vælg andre datoer — eller se", "Choose other dates — or take a look at", "Wählt andere Daten — oder werft einen Blick auf")} <a href="${other.href}">${other.name}</a>.</p>`;
    if (S.error === "engine") return `<p class="bk-warn">${tr("Vi kunne ikke hente pris og ledighed", "We could not fetch the price and availability", "Preis und Verfügbarkeit konnten wir nicht abrufen")}</p><p class="sub">${tr("Intet er booket. Prøv igen om lidt.", "Nothing has been booked. Please try again in a moment.", "Es wurde nichts gebucht. Versucht es gleich noch einmal.")}</p>`;
    if (S.quote) return `<p><span class="bk-big">${fmtKr(S.quote.total)}</span> ${tr("i alt", "total", "gesamt")}${S.quote.demo ? '<span class="bk-demo">Demo</span>' : ""}</p><p class="sub">${plural(S.quote.nights, ...NIGHT)} · ${plural(guests(), ...GUEST)} · ${S.quote.feesNote}</p>`;
    if (S.start && !S.end) return `<p class="bk-big">${tr("Vælg afrejsedato", "Choose a check-out date", "Abreisedatum wählen")}</p><p class="sub">${tr("Samlet pris vises, når perioden er komplet.", "The total price appears once the stay is complete.", "Der Gesamtpreis erscheint, sobald der Zeitraum vollständig ist.")}</p>`;
    return `<p class="bk-big">${tr("Tilføj datoer for priser", "Add dates for prices", "Reisedaten für Preise hinzufügen")}</p>`;
  }
  function renderBooking() {
    $(".bk-head", card).innerHTML = headHTML();
    V("start").forEach(el => { el.textContent = S.start ? fmtShort(S.start) : tr("Tilføj dato", "Add date", "Datum hinzufügen"); el.classList.toggle("has-value", !!S.start); });
    V("end").forEach(el => { el.textContent = S.end ? fmtShort(S.end) : tr("Tilføj dato", "Add date", "Datum hinzufügen"); el.classList.toggle("has-value", !!S.end); });
    V("guests").forEach(el => { el.textContent = plural(guests(), ...GUEST); });
    V("adults").forEach(el => { el.textContent = S.adults; });
    V("children").forEach(el => { el.textContent = S.children; });
    const full = guests() >= L.maxGuests;
    $('[data-step="adults:-1"]').disabled = S.adults <= 1;
    $('[data-step="children:-1"]').disabled = S.children <= 0;
    $('[data-step="adults:1"]').disabled = full;
    $('[data-step="children:1"]').disabled = full;
    const cap = V("cap")[0];
    cap.classList.toggle("is-hit", full);
    cap.innerHTML = `${full ? tr(`Huset har plads til højst ${L.maxGuests} gæster.`, `The house sleeps a maximum of ${L.maxGuests} guests.`, `Das Haus bietet Platz für höchstens ${L.maxGuests} Gäste.`) : tr(`Højst ${L.maxGuests} gæster.`, `Maximum ${L.maxGuests} guests.`, `Höchstens ${L.maxGuests} Gäste.`)}${L.guestNote ? ` ${esc(L.guestNote)}` : ""}${full && L.capAlt ? ` <a href="${L.capAlt.href}">${esc(L.capAlt.text)}</a>` : ""}`;

    // Error beside the date controls
    const err = $("#bk-dates-error");
    const dateCells = $$('.bk-dates .bk-cell', card);
    if (S.error === "unavailable") {
      err.innerHTML = `${ic("alert", "ic--sm")}<span>${tr("De valgte datoer er optaget.", "The chosen dates are unavailable.", "Die gewählten Daten sind belegt.")}</span>`;
      err.classList.add("is-visible");
      dateCells.forEach(c => c.setAttribute("aria-invalid", "true"));
    } else {
      err.innerHTML = ""; err.classList.remove("is-visible");
      dateCells.forEach(c => c.removeAttribute("aria-invalid"));
    }

    // Popover head
    $("#pop-dates-title").textContent = S.start && S.end ? plural(nights(S.start, S.end), ...NIGHT) : S.start ? tr("Vælg afrejsedato", "Choose a check-out date", "Abreisedatum wählen") : tr("Vælg ankomstdato", "Choose a check-in date", "Anreisedatum wählen");
    V("range").forEach(el => { el.textContent = S.start && S.end ? `${fmtMed(S.start)} – ${fmtMed(S.end)}` : tr("Tilføj rejsedatoer for at se den præcise pris", "Add travel dates to see the exact price", "Reisedaten hinzufügen, um den genauen Preis zu sehen"); });

    // Primary action
    const btn = $('[data-action="primary"]', card);
    btn.removeAttribute("aria-disabled");
    if (S.loading) { btn.textContent = tr("Tjekker…", "Checking…", "Wird geprüft…"); btn.setAttribute("aria-disabled", "true"); }
    else if (S.quote) btn.textContent = tr("Fortsæt til booking", "Continue to booking", "Weiter zur Buchung");
    else if (S.error === "engine") btn.textContent = tr("Prøv igen", "Try again", "Erneut versuchen");
    else if (S.error === "unavailable") btn.textContent = tr("Vælg andre datoer", "Choose other dates", "Andere Daten wählen");
    else btn.textContent = tr("Tjek ledighed", "Check availability", "Verfügbarkeit prüfen");

    const note = V("note")[0];
    if (S.error === "engine") note.innerHTML = `${tr("Skriv til os i stedet", "Write to us instead", "Schreibt uns stattdessen")}: <a href="https://wa.me/4525882558" rel="noopener">${tr("Skriv til os på WhatsApp", "Message us on WhatsApp", "Schreibt uns auf WhatsApp")}</a>`;
    else note.innerHTML = S.note || "";

    $$("[data-summary]").forEach(el => { el.innerHTML = summaryHTML(); });
    $(".mobile-bar .btn").textContent = S.quote ? tr("Fortsæt", "Continue", "Weiter") : tr("Tjek ledighed", "Check availability", "Verfügbarkeit prüfen");
  }

  /* ---------------- Popovers ---------------- */
  let pop = null;
  function openPop(name, trigger) {
    closePop();
    const el = $(`[data-pop="${name}"]`, card);
    el.hidden = false;
    $$(`[data-open="${name}"]`, card).forEach(t => t.setAttribute("aria-expanded", "true"));
    pop = { el, name, trigger: trigger || $(`[data-open="${name}"]`, card) };
    if (name === "dates") {
      renderCalendars();
      const target = $(".day.is-selected", el) || $(".day:not(:disabled)", el);
      if (target) target.focus();
    } else {
      const first = $("button:not(:disabled)", el); if (first) first.focus();
    }
  }
  function closePop(returnFocus) {
    if (!pop) return;
    pop.el.hidden = true;
    $$(`[data-open="${pop.name}"]`, card).forEach(t => t.setAttribute("aria-expanded", "false"));
    if (returnFocus && pop.trigger) pop.trigger.focus();
    pop = null;
  }
  $$("[data-open]", card).forEach(t => t.addEventListener("click", () => {
    if (pop && pop.name === t.dataset.open) closePop(); else openPop(t.dataset.open, t);
  }));
  document.addEventListener("click", e => {
    if (!pop) return;
    const path = e.composedPath();
    if (path.includes(pop.el) || e.target.closest("[data-open],[data-opens-pop]")) return;
    closePop();
  });

  // Steppers
  $$("[data-step]", card).forEach(b => b.addEventListener("click", () => {
    const [k, n] = b.dataset.step.split(":");
    S[k] = Math.max(k === "adults" ? 1 : 0, S[k] + Number(n));
    if (guests() > L.maxGuests) S[k] -= Number(n);
    renderBooking();
    if (S.start && S.end) requestQuote();
  }));

  /* ---------------- Mobile sheet ---------------- */
  let sheetOpener = null;
  function openSheet(withDates) {
    sheetOpener = document.activeElement;
    rail.classList.add("is-open");
    $(".sheet-backdrop").classList.add("is-open");
    rail.setAttribute("role", "dialog"); rail.setAttribute("aria-modal", "true");
    document.body.style.overflow = "hidden";
    setTimeout(() => { if (withDates) openPop("dates"); else $(".bk-cell", card).focus(); }, 60);
  }
  function closeSheet() {
    if (!rail.classList.contains("is-open")) return;
    closePop();
    rail.classList.remove("is-open");
    $(".sheet-backdrop").classList.remove("is-open");
    rail.removeAttribute("role"); rail.removeAttribute("aria-modal");
    document.body.style.overflow = "";
    if (sheetOpener) sheetOpener.focus();
  }
  rail.addEventListener("keydown", e => {
    if (e.key !== "Tab" || !rail.classList.contains("is-open")) return;
    const f = $$("button:not(:disabled), a[href]", rail).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  function toBooking() {
    if (isSheet()) { openSheet(!(S.start && S.end)); return; }
    rail.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "start" });
    setTimeout(() => { if (!(S.start && S.end)) openPop("dates"); else $('[data-action="primary"]', card).focus(); }, reduce() ? 0 : 450);
  }

  /* ---------------- Actions ---------------- */
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-action]");
    if (!a) return;
    const act = a.dataset.action;
    if (act === "primary") {
      if (S.loading) return;
      if (S.quote) { S.note = tr("<strong>Prototype:</strong> her overtager booking-motoren betaling og bekræftelse.", "<strong>Prototype:</strong> this is where the booking engine takes over payment and confirmation.", "<strong>Prototyp:</strong> Hier übernimmt die Buchungs-Engine Zahlung und Bestätigung."); renderBooking(); return; }
      if (S.error === "engine") { requestQuote(); return; }
      openPop("dates", a);
    }
    if (act === "to-booking") toBooking();
    if (act === "open-sheet") openSheet(!(S.start && S.end));
    if (act === "close-sheet") closeSheet();
    if (act === "close-pop") closePop(true);
    if (act === "clear") { S.start = S.end = null; S.quote = null; S.error = null; S.note = ""; S.qid++; S.loading = false; renderCalendars(); renderBooking(); }
  });

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (document.querySelector("dialog[open]")) return; // native dialogs handle Escape
    if (pop) { closePop(true); return; }
    closeSheet();
  });

  /* ---------------- Dialogs ---------------- */
  function openModal(id, opener) {
    const d = document.getElementById(id);
    d._opener = opener || document.activeElement;
    d.showModal();
    return d;
  }
  $$("dialog").forEach(d => {
    d.addEventListener("click", e => {
      if (e.target.closest("[data-close]")) d.close();
      else if (e.target === d && d.classList.contains("modal") && !d.classList.contains("tour")) d.close(); // backdrop click
    });
    d.addEventListener("close", () => { if (d._opener && document.contains(d._opener)) d._opener.focus(); });
  });
  $$("[data-modal]").forEach(b => b.addEventListener("click", () => openModal(b.dataset.modal, b)));

  /* ---------------- Gallery: big photo + strip ---------------- */
  let gi = 0;
  const stageImg = $(".gallery__open img");
  const gCount = $(".gallery__count");
  function showPhoto(i, announce) {
    gi = (i + P.length) % P.length;
    stageImg.src = P[gi].src; stageImg.alt = P[gi].alt;
    gCount.textContent = `${gi + 1} / ${P.length}`;
    $$("[data-thumb]").forEach(t => t.setAttribute("aria-current", String(+t.dataset.thumb === gi)));
    if (announce) V("glive")[0].textContent = `${tr("Billede", "Photo", "Foto")} ${gi + 1} ${tr("af", "of", "von")} ${P.length}: ${P[gi].alt}`;
  }
  $$("[data-thumb]").forEach(t => t.addEventListener("click", () => showPhoto(+t.dataset.thumb, true)));
  $$("[data-gnav]").forEach(b => b.addEventListener("click", () => showPhoto(gi + Number(b.dataset.gnav), true)));
  function swipe(el, fn) {
    let x0 = null;
    el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) fn(dx < 0 ? 1 : -1);
    });
  }
  swipe($(".gallery__stage"), d => showPhoto(gi + d, true));

  // Photo tour + viewer
  let vi = 0;
  const viewer = $("#m-viewer");
  function showView(i) {
    vi = (i + P.length) % P.length;
    const img = $(".viewer__stage img", viewer);
    img.src = P[vi].src; img.alt = P[vi].alt;
    V("vcount")[0].textContent = `${vi + 1} / ${P.length}`;
    V("vcap")[0].textContent = P[vi].alt;
  }
  $(".gallery__open").addEventListener("click", e => { showView(gi); openModal("m-viewer", e.currentTarget); });
  $$("[data-tour]").forEach(b => b.addEventListener("click", () => { const d = openModal("m-tour", b); d.scrollTop = 0; $("[data-close]", d).focus(); }));
  $$("[data-view]").forEach(b => b.addEventListener("click", () => { showView(+b.dataset.view); openModal("m-viewer", b); }));
  $$("[data-vnav]", viewer).forEach(b => b.addEventListener("click", () => showView(vi + Number(b.dataset.vnav))));
  swipe($(".viewer__stage", viewer), d => showView(vi + d));
  viewer.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); showView(vi - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); showView(vi + 1); }
  });
  // Closing the viewer from the page gallery keeps the page photo in sync.
  viewer.addEventListener("close", () => { if (viewer._opener && viewer._opener.classList.contains("gallery__open")) showPhoto(vi, false); });

  // Review translation ⇄ original, and "Læs mere" only where the text is actually clamped.
  // Delegated on the section so the handlers survive the live-dataset redraw.
  const revSection = $("#anmeldelser");
  const wireClamp = () => $$("[data-rv-box]", revSection).forEach(box => {
    const btn = $(`[data-rv-more="${box.dataset.rvBox}"]`, revSection);
    if (box.scrollHeight > box.clientHeight + 2) btn.hidden = false;
  });
  revSection.addEventListener("click", e => {
    const tg = e.target.closest("[data-rv-toggle]");
    if (tg) {
      const i = +tg.dataset.rvToggle, r = Q[i];
      const showOriginal = tg.getAttribute("aria-pressed") !== "true";
      tg.setAttribute("aria-pressed", String(showOriginal));
      $(`[data-rv="${i}"]`, revSection).textContent = showOriginal ? r.original : r.text;
      tg.textContent = showOriginal ? tr("Vis oversættelse", "Show translation", "Übersetzung anzeigen") : translatedLabel(r);
      return;
    }
    const more = e.target.closest("[data-rv-more]");
    if (more) {
      const box = $(`[data-rv-box="${more.dataset.rvMore}"]`, revSection);
      const open = box.classList.toggle("is-open");
      more.setAttribute("aria-expanded", String(open));
      more.textContent = open ? tr("Vis mindre", "Show less", "Weniger anzeigen") : tr("Læs mere", "Read more", "Mehr lesen");
    }
  });
  wireClamp();

  // Live dataset: redraw only the review spots when its version differs from the snapshot. Failure or timeout changes nothing.
  R.load().then(live => {
    if (!live || live.version === data.version) return;
    data = live;
    document.documentElement.dataset.reviewsVersion = data.version;
    $("[data-rev=rating]").innerHTML = ratingLink();
    revSection.innerHTML = reviewsSection();
    wireClamp();
  });

  /* ---------------- Sticky section nav ---------------- */
  const subnav = $(".subnav");
  const cta = $(".subnav__cta");
  const sections = ["billeder", "sadan-bor-i", "godt-at-vide", "faciliteter", "anmeldelser", "beliggenhed"].map(id => document.getElementById(id));
  function onScroll() {
    const show = $(".gallery__stage").getBoundingClientRect().bottom < 0;
    subnav.classList.toggle("is-visible", show);
    subnav.inert = !show;
    const r = card.getBoundingClientRect();
    cta.classList.toggle("is-visible", show && !isSheet() && (r.bottom < 64 || r.top > innerHeight));
    let active = null;
    sections.forEach(s => { if (s.getBoundingClientRect().top < 110) active = s.id; });
    $$("a", subnav).forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + active));
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  let rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => { renderCalendars(); onScroll(); if (!isSheet()) closeSheet(); }, 150);
  });

  /* Location map: Leaflet (window.L — L here is the listing) + OpenStreetMap tiles, showing the Thy area around the
     house, forest pin with the logo. Built when the section nears the viewport so tiles don't load with the page. */
  const mapEl = $("#house-map");
  if (mapEl && window.L && L.pin) {
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      const map = window.L.map(mapEl, { scrollWheelZoom: false }).setView(L.pin, 11);
      /* OpenStreetMap standard tiles (CARTO basemaps now need an API key). Fine for the prototype; pick a keyed provider before launch. */
      window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);
      const icon = window.L.divIcon({
        className: "map-pin",
        html: '<span class="map-pin__head"><img src="../assets/brand/logo-cream.png" alt=""></span>',
        iconSize: [44, 54], iconAnchor: [22, 52]
      });
      window.L.marker(L.pin, { icon, keyboard: false, title: L.name }).addTo(map);
    }, { rootMargin: "300px" });
    io.observe(mapEl);
  }

  showPhoto(0, false);
  renderBooking();
  onScroll();
})();

/* Thy Oak Houses — front page, variant B ("Alondra").
   Reference leads: Marcellus/Figtree type, split hero with overlapping photo collage
   and a floating rating card, roman-numeral "menu" list, full-bleed photo band,
   staggered host photos. TOH forest/linen palette and own photos only.
   Review numbers come only from the TOHReviews adapter (scripts/reviews-data.js). */

(() => {
  "use strict";
  const { tr, dec } = I18N;
  const RAW = window.LISTINGS || {};
  const EN = window.LISTING_EN || {}, DE = window.LISTING_DE || {};
  /* Danish data as written; LS is the same data in the current language. */
  const LS = Object.fromEntries(Object.keys(RAW).map(id => [id, I18N.localize(RAW[id], EN[id], DE[id])]));
  const R = window.TOHReviews;
  const app = document.getElementById("app");
  if (!LS.tiny || !LS.ocean || !app) return;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ic = (d, cls = "ic") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
  const I = {
    star: '<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="currentColor" stroke="none"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 14.2c1.7.6 2.8 2.2 3 4.8"/>',
    bed: '<path d="M3 18v-8M21 18v-5a3 3 0 0 0-3-3H10v8M3 15h18"/><circle cx="6.5" cy="12" r="1.5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>'
  };
  /* Base path to the prototype root: "../" from front-b/, "" when served as the root index.html. */
  const B = window.FRONT_BASE ?? "../";
  const fromRoot = s => (B ? s : s.replace(/^\.\.\//, "")); // house data paths are relative to tiny/ and ocean/

  /* Rendered from the snapshot first; only the review spots (data-rev) are redrawn if the live dataset differs. */
  let data = R.snapshot();
  const houses = ["tiny", "ocean"].map(id => ({ id, L: LS[id] }));
  document.documentElement.dataset.reviewsVersion = data.version;

  const ratingTick = ({ id }) => {
    const h = data.houses[id];
    return `${ic(I.star, "ic ic--star")}${dec(h.rating_avg, 2)} · ${h.count} ${tr("anmeldelser fra gæster", "guest reviews", "Gästebewertungen")}`;
  };
  const heroStat = () => `<span class="collage__num" data-rev="num">${dec(data.total.rating_avg, 2)}</span>
          <span data-rev="count">${ic(I.star, "ic ic--star")}${ic(I.star, "ic ic--star")}${ic(I.star, "ic ic--star")}${ic(I.star, "ic ic--star")}${ic(I.star, "ic ic--star")}<br>${data.total.count} ${tr("gæsteanmeldelser", "guest reviews", "Gästebewertungen")}</span>`;
  const sourceLine = () => `${tr("Bedømmelser fra gæster", "Ratings from guests", "Bewertungen von Gästen")}${data.source_checked_at ? `, ${tr("opdateret", "updated", "Stand")} ${R.fmtDate(data.source_checked_at, I18N.locale)}` : ""}. ${houses.map(h => `<a href="${R.airbnbUrl(h.id, I18N.lang)}" target="_blank" rel="noopener">${esc(h.L.name)} ${tr("på Airbnb", "on Airbnb", "auf Airbnb")} ↗</a>`).join(" · ")}`;

  /* Area highlights belong to Thy; house-specific distances stay on the listing pages. */
  const places = [
    {
      icon: '<path d="M3 7c3-4 5 4 9 0s6 0 9 0M3 12c3-4 5 4 9 0s6 0 9 0M3 17c3-4 5 4 9 0s6 0 9 0"/>',
      name: tr("Vesterhavet & kystlivet", "The North Sea & coastal life", "Nordsee & Küstenleben"),
      detail: tr("Strande, surf og fiskerbåde ved Vorupør og Klitmøller.", "Beaches, surf and fishing boats around Vorupør and Klitmøller.", "Strände, Surfen und Fischerboote rund um Vorupør und Klitmøller.")
    },
    {
      icon: '<path d="m7 15 5-11 5 11h-3l4 5H6l4-5H7ZM12 20v2"/>',
      name: tr("Nationalpark Thy", "Thy National Park", "Nationalpark Thy"),
      detail: tr("Klitheder, søer og åbne landskaber.", "Dune heaths, lakes and open landscapes.", "Dünenheiden, Seen und weite Landschaften.")
    },
    {
      icon: '<path d="M14 3c-8 4 8 6 0 10S6 18 10 21M4 8l2-4 2 4M6 4v10M18 18l2-4 2 4M20 14v7"/>',
      name: tr("Vandre- & cykelture", "Walking & cycling", "Wandern & Radfahren"),
      detail: tr("På opdagelse mellem klitter, skov og små kystbyer.", "Explore dunes, woodland and small coastal villages.", "Unterwegs zwischen Dünen, Wald und kleinen Küstenorten.")
    },
    {
      icon: '<path d="M4 3v5c0 3 5 3 5 0V3M6.5 3v18M19 21V3c-4 2-5 7-5 10h5"/>',
      name: tr("Smagen af Thy", "A taste of Thy", "Thy genießen"),
      detail: tr("Frisk fisk, lokale råvarer og små spisesteder.", "Fresh fish, local produce and small places to eat.", "Frischer Fisch, regionale Zutaten und kleine Lokale.")
    },
    {
      icon: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10ZM18 2v6M15 5h6"/>',
      name: tr("Ro & mørke nætter", "Stillness & dark nights", "Ruhe & dunkle Nächte"),
      detail: tr("Højt til himlen, stille aftener og stjerner over klitterne.", "Wide skies, quiet evenings and stars above the dunes.", "Weiter Himmel, stille Abende und Sterne über den Dünen.")
    }
  ];

  const detail = {
    tiny: tr("Kaffe på terrassen, en tur mod havet og aftenen ved bålstedet.", "Coffee on the terrace, a walk towards the sea and the evening by the fire pit.", "Kaffee auf der Terrasse, ein Spaziergang zum Meer und der Abend an der Feuerstelle."),
    ocean: tr("Plads til at samles i Vorupør Klit, med en kilometer til Vesterhavet.", "Room to gather in Vorupør Klit, a kilometre from the North Sea.", "Platz zum Zusammenkommen in Vorupør Klit, einen Kilometer von der Nordsee entfernt.")
  };
  const house = ({ id, L }, i) => `<article class="house${i % 2 ? " house--flip" : ""}" aria-labelledby="h-${id}">
      <a class="house__media" href="${B}${id}/" tabindex="-1" aria-hidden="true">
        <img src="${esc(fromRoot(L.photos[0].src))}" alt="" loading="${i ? "lazy" : "eager"}">
      </a>
      <div class="house__copy">
        <p class="eyebrow">${esc(L.place)}</p>
        <h3 id="h-${id}"><a href="${B}${id}/">${esc(L.name)}</a></h3>
        <p class="house__intro">${esc(L.intro)}</p>
        <ul class="ticks">
          <li>${ic(I.check)}${esc(detail[id])}</li>
          <li>${ic(I.users)}${esc(L.facts[0])} · ${esc(L.facts[1])}</li>
          <li data-rev="house-${id}">${ratingTick({ id })}</li>
        </ul>
        <a class="btn btn--forest" href="${B}${id}/">${tr("Se huset", "See the house", "Haus ansehen")}</a>
      </div>
    </article>`;

  app.innerHTML = `
<header class="header">
  <div class="wrap header__row">
    <a class="brand" href="./" aria-current="page"><img class="brand__logo--light" src="${B}assets/brand/logo-cream.png" alt="" width="28" height="36"><img class="brand__logo--dark" src="${B}assets/brand/logo.png" alt="" width="28" height="36"><span>Thy Oak Houses<small>${I18N.s("brandSmall")}</small></span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${ic(I.menu)}${I18N.s("menu")}</button>
    <nav id="site-nav" class="nav" aria-label="${I18N.s("navLabel")}">
      <a href="${B}tiny/">Tiny Oak House</a>
      <a href="${B}ocean/">Ocean Oak House</a>
      <a href="#stedet">${I18N.s("navPlace")}</a>
      <a href="#om-os">${I18N.s("navAbout")}</a>
      <div class="lang-switch lang-switch--menu" data-lang-slot></div>
    </nav>
    <a class="btn btn--sm header__cta" href="#husene">${I18N.s("cta")}</a>
    <div class="lang-switch lang-switch--bar" data-lang-slot></div>
  </div>
</header>

<main id="main">
  <section class="hero" aria-labelledby="h-front">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow">${tr("Nationalpark Thy · Vesterhavet", "Thy National Park · The North Sea", "Nationalpark Thy · Nordsee")}</p>
        <h1 id="h-front">${tr("Et roligt sted at lande ved Vesterhavet", "A quiet place to land by the North Sea", "Ein ruhiger Ort zum Ankommen an der Nordsee")}</h1>
        <p class="hero__lead">${tr("To huse mellem klithede, hav og store himle. Til langsomme morgener, salt på kinderne og aftener, der gerne må vare lidt længere.", "Two houses between dune heath, sea and big skies. For slow mornings, salt on your cheeks and evenings that are welcome to last a little longer.", "Zwei Häuser zwischen Dünenheide, Meer und weitem Himmel. Für langsame Morgen, Salz auf den Wangen und Abende, die gerne etwas länger dauern dürfen.")}</p>
        <div class="hero__actions">
          <a class="btn btn--forest" href="#husene">${tr("Se husene", "See the houses", "Häuser ansehen")}</a>
          <a class="btn btn--ghost" href="#stedet">${tr("Om stedet", "About the place", "Über den Ort")}</a>
        </div>
      </div>
      <div class="collage">
        <img class="collage__big" src="${B}assets/ocean/photos/ocean-01.jpg" alt="${tr("Ocean Oak House i solnedgang mellem fyr og klithede", "Ocean Oak House at sunset between the lighthouse and the dune heath", "Ocean Oak House im Sonnenuntergang zwischen Leuchtturm und Dünenheide")}" fetchpriority="high">
        <img class="collage__small" src="${B}assets/tiny/photos/tiny-19.jpg" alt="${tr("Tiny Oak House i aftenlys med terrasse og have", "Tiny Oak House in evening light with terrace and garden", "Tiny Oak House im Abendlicht mit Terrasse und Garten")}" loading="eager">
        <div class="collage__stat" data-rev="stat">
          ${heroStat()}
        </div>
      </div>
    </div>
  </section>

  <section id="husene" class="section section--tint" aria-labelledby="h-houses">
    <div class="wrap">
      <p class="eyebrow">${tr("Husene", "The houses", "Die Häuser")}</p>
      <h2 id="h-houses">${tr("To huse, to slags ro", "Two houses, two kinds of calm", "Zwei Häuser, zweierlei Ruhe")}</h2>
      <div class="houses">${houses.map(house).join("")}</div>
    </div>
  </section>

  <section id="stedet" aria-labelledby="h-place">
  <div class="band">
    <div class="wrap band__copy">
      <div class="band__head">
        <p class="eyebrow eyebrow--light">${tr("Stedet", "The place", "Der Ort")}</p>
        <h2 id="h-place">${tr("Havet, heden og alt det imellem", "The sea, the heath and everything in between", "Das Meer, die Heide und alles dazwischen")}</h2>
      </div>
    </div>
    <img src="${B}assets/place/deer-dunes.jpg" alt="${tr("AI-genereret illustration af kronhjorte i klitterne", "AI-generated illustration of red deer in the dunes", "KI-generierte Illustration von Rothirschen in den Dünen")}" loading="lazy" decoding="async">
  </div>

  <div class="section place--after-band">
    <div class="wrap place">
      <div class="place__copy">
        <p class="place__lead">${tr("En morgen ved bådene på stranden. En sti gennem klitterne. En dag med sand mellem tæerne og blikket mod bølgerne. I Thy er der plads til at lade dagen tage sin egen retning.", "A morning by the boats on the beach. A path through the dunes. A day with sand between your toes and your eyes on the waves. In Thy there is room to let the day take its own direction.", "Ein Morgen bei den Booten am Strand. Ein Pfad durch die Dünen. Ein Tag mit Sand zwischen den Zehen und dem Blick auf die Wellen. In Thy ist Platz, den Tag seinen eigenen Weg nehmen zu lassen.")}</p>
        <ol class="menu" aria-label="${tr("Oplev Thy", "Discover Thy", "Thy entdecken")}">
          ${places.map(p => `<li>${ic(p.icon, "menu__icon")}<span><span class="menu__name">${esc(p.name)}</span><span class="menu__dist">${esc(p.detail)}</span></span></li>`).join("")}
        </ol>
      </div>
      <figure class="place__photo">
        <img src="${B}assets/ocean/photos/ocean-24.jpg" alt="${tr("Fiskerbåde trukket op på stranden ved Vorupør i lavt sollys", "Fishing boats pulled up on the beach at Vorupør in low sunlight", "Fischerboote am Strand von Vorupør im tief stehenden Sonnenlicht")}" loading="lazy" decoding="async">
        <figcaption>${tr("Fiskerbådene på stranden i Vorupør", "The fishing boats on the beach at Vorupør", "Die Fischerboote am Strand von Vorupør")}</figcaption>
      </figure>
    </div>
  </div>
  </section>

  <section id="om-os" class="section section--tint" aria-labelledby="h-hosts">
    <div class="wrap hosts">
      <img class="hosts__portrait" src="${B}assets/hosts/mona-brian-beach.jpg" alt="${tr("Mona og Brian på stranden ved solnedgang", "Mona and Brian on the beach at sunset", "Mona und Brian am Strand bei Sonnenuntergang")}" loading="lazy" decoding="async">
      <div class="hosts__copy">
        <p class="eyebrow">${I18N.s("navAbout")}</p>
        <h2 id="h-hosts">${tr("To huse. Og os bag dem.", "Two houses. And us behind them.", "Zwei Häuser. Und wir dahinter.")}</h2>
        <p>${tr("Vi er Mona og Brian, værterne bag Thy Oak Houses. Tiny Oak House ligger på vores egen grund, og Ocean Oak House ligger i Vorupør Klit, tæt på Vesterhavet.", "We are Mona and Brian, the hosts behind Thy Oak Houses. Tiny Oak House is on our own land, and Ocean Oak House is in Vorupør Klit, close to the North Sea.", "Wir sind Mona und Brian, die Gastgeber von Thy Oak Houses. Tiny Oak House steht auf unserem eigenen Grundstück, und Ocean Oak House liegt in Vorupør Klit, nah an der Nordsee.")}</p>
        <p>${tr("Har I spørgsmål om husene eller området, svarer vi personligt, på dansk, engelsk eller tysk.", "If you have questions about the houses or the area, we reply personally, in Danish, English or German.", "Habt ihr Fragen zu den Häusern oder zur Umgebung, antworten wir persönlich, auf Dänisch, Englisch oder Deutsch.")}</p>
        <p><a href="https://wa.me/4525882558" rel="noopener">${tr("Skriv til os på WhatsApp", "Message us on WhatsApp", "Schreibt uns auf WhatsApp")}</a></p>
        <p class="hosts__quote">${tr("“Vi håber, at I finder jer godt til rette her.”", "“We hope you will feel at home here.”", "„Wir hoffen, dass ihr euch hier richtig wohlfühlt.“")}</p>
      </div>
    </div>
  </section>

  <p class="wrap source" data-rev="source">${sourceLine()}</p>
</main>

<footer class="footer">
  <div class="wrap">
    <div class="footer__cols">
      <div><a class="brand" href="./"><img src="${B}assets/brand/logo-cream.png" alt="" width="28" height="36"><span>Thy Oak Houses</span></a><p>${I18N.s("footBlurb")}</p></div>
      <div><h3>${I18N.s("footHouses")}</h3><ul><li><a href="${B}tiny/">Tiny Oak House</a></li><li><a href="${B}ocean/">Ocean Oak House</a></li></ul></div>
      <div><h3>${I18N.s("footAbout")}</h3><ul><li><a href="#om-os">Brian &amp; Mona</a></li><li><a href="https://wa.me/4525882558" rel="noopener">${tr("Skriv til os på WhatsApp", "Message us on WhatsApp", "Schreibt uns auf WhatsApp")}</a></li></ul></div>
      <div><h3>${I18N.s("footPolicies")}</h3><ul><li><a href="${B}politikker/#afbestilling">${I18N.s("footCancel")}</a></li><li><a href="${B}politikker/#privatliv">${I18N.s("footPrivacy")}</a></li></ul></div>
    </div>
    <div class="footer__legal"><span>© 2026 Thy Oak Houses</span><span>${I18N.s("footLegal")}</span></div>
  </div>
</footer>`;

  /* Live dataset: redraw just the review spots when its version differs from the snapshot. Failure or timeout changes nothing. */
  R.load().then(live => {
    if (!live || live.version === data.version) return;
    data = live;
    document.documentElement.dataset.reviewsVersion = data.version;
    const spot = k => app.querySelector(`[data-rev="${k}"]`);
    spot("stat").innerHTML = heroStat();
    houses.forEach(h => { spot(`house-${h.id}`).innerHTML = ratingTick(h); });
    spot("source").innerHTML = sourceLine();
  });

  /* Forest header at the top; light once the page is scrolled. */
  const header = app.querySelector(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const t = app.querySelector(".nav-toggle"), n = app.querySelector("#site-nav");
  const closeMenu = () => { n.classList.remove("is-open"); t.setAttribute("aria-expanded", "false"); };
  t.addEventListener("click", () => { const o = n.classList.toggle("is-open"); t.setAttribute("aria-expanded", String(o)); });
  n.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && n.classList.contains("is-open")) { closeMenu(); t.focus(); } });
})();

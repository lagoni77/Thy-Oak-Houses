/* Thy Oak Houses — front page (prototype v3).
   Compact entry page per the plan: two real-photo house choices plus Om os.
   No search, filters, prices or booking form here; booking lives on each house page.
   Facts come from window.LISTINGS (data/tiny.js, data/ocean.js), numbers from
   the TOHReviews adapter (scripts/reviews-data.js), photos from the Mainframe photo registry projection. */

(() => {
  "use strict";
  const LS = window.LISTINGS || {};
  const R = window.TOHReviews;
  const app = document.getElementById("app");
  if (!LS.tiny || !LS.ocean || !app) return;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dec = (n, d) => (n == null ? "–" : n.toFixed(d).replace(".", ","));
  const root = src => src.replace(/^\.\.\//, ""); // house data paths are relative to tiny/ and ocean/
  const star = '<svg class="star-fill" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  const menu = '<svg class="ic ic--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';

  /* Numbers and date come from the TOHReviews adapter (scripts/reviews-data.js): snapshot first, live dataset if it differs. */
  let data = R.snapshot();
  const houses = ["tiny", "ocean"].map(id => ({ id, L: LS[id] }));
  const proofLine = () => `${star}${dec(data.total.rating_avg, 2)} samlet · ${data.total.count} anmeldelser fra gæster`;
  const sourceLine = () => `Bedømmelser fra gæster${data.source_checked_at ? `, opdateret ${R.fmtDate(data.source_checked_at, "da-DK")}` : ""}. ${houses.map(h => `<a href="${R.airbnbUrl(h.id, "da")}" target="_blank" rel="noopener">${esc(h.L.name)} på Airbnb ↗</a>`).join(" · ")}`;

  const card = ({ id, L, s }) => {
    const cover = L.photos[0];
    return `<article class="pick" aria-labelledby="pick-${id}">
      <a class="pick__media" href="${id}/" tabindex="-1" aria-hidden="true"><img src="${esc(root(cover.src))}" alt="" loading="eager"></a>
      <div class="pick__body">
        <p class="pick__place">${esc(L.place)}</p>
        <h2 id="pick-${id}"><a href="${id}/">${esc(L.name)}</a></h2>
        <p class="pick__facts">${L.facts.map(f => `<span>${esc(f)}</span>`).join("")}</p>
        <p class="pick__intro">${esc(L.intro)}</p>
        <ul class="pick__high">${L.highlights.map(h => `<li>${esc(h.title)}</li>`).join("")}</ul>
        <div class="pick__foot">
          <a class="rating" href="${id}/#anmeldelser">${star}${dec(s.rating, 2)} · <span>${s.count} anmeldelser</span></a>
          <a class="btn" href="${id}/">Se ${esc(L.name)}</a>
        </div>
      </div>
    </article>`;
  };

  app.innerHTML = `
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="./" aria-current="page"><img src="assets/brand/logo.png" alt="" width="32" height="41"><span>Thy Oak Houses</span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${menu}Menu</button>
    <nav id="site-nav" class="nav" aria-label="Hovedmenu">
      <a href="tiny/">Tiny Oak House</a>
      <a href="ocean/">Ocean Oak House</a>
      <a href="om-os/">Om os</a>
    </nav>
  </div>
</header>

<main id="main">
  <div class="wrap front">
    <section class="front-intro" aria-labelledby="h-front">
      <p class="eyebrow">Nationalpark Thy · Vesterhavet · Cold Hawaii</p>
      <h1 id="h-front">To huse i Nationalpark Thy, hvor Vesterhavet er nærmeste nabo</h1>
      <p class="front-intro__lead">Stilhed, klithede og stjernehimmel. Book direkte hos Brian &amp; Mona.</p>
      <ul class="proof">
        <li data-rev="proof">${proofLine()}</li>
        <li>Begge huse: Gæsternes favorit</li>
        <li>Superhost · 2 år</li>
      </ul>
    </section>

    <section class="picks" aria-label="Vælg hus">
      ${houses.map(card).join("")}
    </section>

    <section class="front-place" aria-labelledby="h-place">
      <div>
        <p class="eyebrow">Stedet</p>
        <h2 id="h-place">Danmarks vildeste kyst, langt fra alt det andre</h2>
      </div>
      <div class="prose">
        <p>Nationalpark Thy er Danmarks første nationalpark — lynghede, plantage og Vesterhav i ét landskab, der ikke ligner noget andet sted i landet.</p>
        <p>Thy er et sted for dem, der vil bremse op — og belønnes med orangerøde solnedgange, mørke nætter fulde af stjerner og en ro, det er svært at finde andre steder. Off-season er ikke lavsæson her. Det er den bedste tid.</p>
      </div>
    </section>

    <section class="front-direct" aria-labelledby="h-direct">
      <h2 id="h-direct">Book direkte hos Brian &amp; Mona</h2>
      <ol class="direct">
        <li><strong>Samme værter</strong><p>Samme Superhosts, samme standard og samme personlige service som på Airbnb.</p></li>
        <li><strong>Personlig kontakt</strong><p>Vi svarer selv — på dansk eller tysk — og hjælper med alt fra ankomst til lokale anbefalinger.</p></li>
        <li><strong>Intet platformsgebyr</strong><p>Det, du betaler, går til huset og opholdet. <span class="missing">bekræftes når booking-motoren er valgt</span></p></li>
      </ol>
      <a class="btn-outline" href="om-os/">Mød Brian &amp; Mona</a>
    </section>

    <p class="sub front-source" data-rev="source">${sourceLine()}</p>
  </div>
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div><a class="brand" href="./"><img src="assets/brand/logo-cream.png" alt="" width="40" height="52"><span>Thy Oak Houses</span></a><p>To huse i Nationalpark Thy, Nordjylland.</p></div>
      <div><h3>Husene</h3><ul><li><a href="tiny/">Tiny Oak House</a></li><li><a href="ocean/">Ocean Oak House</a></li></ul></div>
      <div><h3>Om os</h3><ul><li><a href="om-os/">Brian &amp; Mona</a></li><li><span class="missing">kontakt-e-mail mangler</span></li></ul></div>
      <div><h3>Politikker</h3><ul><li><span class="missing">afbestilling</span></li><li><span class="missing">privatliv</span></li></ul></div>
    </div>
    <div class="legal"><span>© 2026 Thy Oak Houses</span><span>Dansk · Deutsch</span></div>
  </div>
</footer>`;

  R.load().then(live => {
    if (!live || live.version === data.version) return;
    data = live;
    app.querySelector('[data-rev="proof"]').innerHTML = proofLine();
    app.querySelector('[data-rev="source"]').innerHTML = sourceLine();
  });

  const t = app.querySelector(".nav-toggle"), n = app.querySelector("#site-nav");
  t.addEventListener("click", () => { const o = n.classList.toggle("is-open"); t.setAttribute("aria-expanded", String(o)); });
})();

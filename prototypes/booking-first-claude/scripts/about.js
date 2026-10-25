/* Thy Oak Houses — About page. Trust figures and house cards read from the
   same projected data as the front page so they cannot drift independently. */
(() => {
  "use strict";
  const app = document.getElementById("main");
  const { tr } = I18N;
  const EN = window.LISTING_EN || {}, DE = window.LISTING_DE || {};
  const raw = window.ABOUT_LISTINGS || {};
  const listings = Object.fromEntries(Object.keys(raw).map(id => [id, I18N.localize(raw[id], EN[id], DE[id])]));
  const stats = window.REVIEW_STATS || {};
  if (!app || !listings.tiny || !listings.ocean) return;

  const esc = value => String(value).replace(/[&<>\"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
  const houses = ["tiny", "ocean"].map(id => ({ id, listing: listings[id], stat: stats[id] || {} }));
  const count = houses.reduce((total, house) => total + (house.stat.count || 0), 0);
  const rating = count ? houses.reduce((total, house) => total + house.stat.rating * house.stat.count, 0) / count : null;
  const formatRating = I18N.dec(rating, 2);
  const updated = houses.map(house => house.stat.updated).filter(Boolean).sort()[0];
  const sourceDate = updated ? new Date(updated).toLocaleDateString(I18N.locale, { day: "numeric", month: "long", year: "numeric" }) : tr("senest opdaterede", "the latest update", "der letzten Aktualisierung");

  const houseCard = ({ id, listing }) => `<a class="house" href="../${id}/"><img src="${esc(listing.photos[0].src)}" alt=""><strong>${esc(listing.name)}</strong><span>${esc(listing.place)}</span></a>`;

  app.innerHTML = `
    <h1>Brian &amp; Mona</h1>
    <p class="intro">${tr("Vi er værterne bag Tiny Oak House og Ocean Oak House i Nationalpark Thy.", "We are the hosts behind Tiny Oak House and Ocean Oak House in Thy National Park.", "Wir sind die Gastgeber von Tiny Oak House und Ocean Oak House im Nationalpark Thy.")}</p>
    <img class="about__photo" src="../assets/hosts/mona-brian-beach.jpg" alt="${tr("Mona og Brian på stranden ved solnedgang", "Mona and Brian on the beach at sunset", "Mona und Brian am Strand bei Sonnenuntergang")}" decoding="async">

    <section aria-labelledby="h-thy">
      <h2 id="h-thy">${tr("Thy og de to huse", "Thy and the two houses", "Thy und die beiden Häuser")}</h2>
      <p>${tr("Tiny Oak House ligger på vores egen grund i en lille landsby, fem minutter fra Cold Hawaii. Ocean Oak House ligger i et roligt sommerhusområde i Vorupør Klit, en kilometer fra Vesterhavet.", "Tiny Oak House sits on our own land in a small village, five minutes from Cold Hawaii. Ocean Oak House is in a quiet holiday-home area in Vorupør Klit, a kilometre from the North Sea.", "Tiny Oak House steht auf unserem eigenen Grundstück in einem kleinen Dorf, fünf Minuten von Cold Hawaii entfernt. Ocean Oak House liegt in einem ruhigen Ferienhausgebiet in Vorupør Klit, einen Kilometer von der Nordsee entfernt.")}</p>
    </section>

    <section aria-labelledby="h-trust">
      <h2 id="h-trust">${tr("Trygt at booke direkte", "Safe to book direct", "Sicher direkt buchen")}</h2>
      <ul class="proof">
        <li>${formatRating} ${tr("samlet", "overall", "gesamt")} · ${count} ${tr("anmeldelser", "reviews", "Bewertungen")}</li>
      </ul>
      <p class="sub about__source">${tr("Kilde: Airbnb, aflæst", "Source: Airbnb, read", "Quelle: Airbnb, Stand")} ${sourceDate}.</p>
    </section>

    <section aria-labelledby="h-contact">
      <h2 id="h-contact">${tr("Kontakt", "Contact", "Kontakt")}</h2>
      <p>${tr("Vi svarer personligt, på dansk, engelsk eller tysk.", "We reply personally, in Danish, English or German.", "Wir antworten persönlich, auf Dänisch, Englisch oder Deutsch.")}</p>
      <p><a href="https://wa.me/4525882558" rel="noopener">${tr("Skriv til os på WhatsApp", "Message us on WhatsApp", "Schreibt uns auf WhatsApp")}</a></p>
    </section>

    <section aria-labelledby="h-houses">
      <h2 id="h-houses">${tr("Husene", "The houses", "Die Häuser")}</h2>
      <div class="houses">${houses.map(houseCard).join("")}</div>
    </section>`;

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
})();

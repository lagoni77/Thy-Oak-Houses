/* Preview placeholders. Replace and review before Hospitable booking goes live. */
(() => {
  const { tr } = I18N;
  document.title = `${I18N.s("footPolicies")} · Thy Oak Houses`;
  document.getElementById("main").innerHTML = `
    <h1>${I18N.s("footPolicies")}</h1>
    <p>${tr("Denne side er under udarbejdelse. Direkte booking er endnu ikke tilgængelig.", "This page is being prepared. Direct booking is not yet available.", "Diese Seite ist in Vorbereitung. Direktbuchungen sind noch nicht verfügbar.")}</p>
    <section id="afbestilling">
      <h2>${tr("Afbestilling", "Cancellation", "Stornierung")}</h2>
      <p>${tr("Vilkår for afbestilling offentliggøres her, inden direkte booking åbner. Har I booket via en anden platform, gælder vilkårene i jeres bookingbekræftelse.", "Cancellation terms will be published here before direct booking opens. If you booked through another platform, please refer to the terms in your booking confirmation.", "Die Stornierungsbedingungen werden hier veröffentlicht, bevor Direktbuchungen möglich sind. Für Buchungen über eine andere Plattform gelten die Bedingungen in eurer Buchungsbestätigung.")}</p>
    </section>
    <section id="privatliv">
      <h2>${tr("Privatliv", "Privacy", "Datenschutz")}</h2>
      <p>${tr("Privatlivspolitikken er under udarbejdelse og offentliggøres før lancering.", "Our privacy policy is being prepared and will be published before launch.", "Unsere Datenschutzerklärung ist in Vorbereitung und wird vor dem Start veröffentlicht.")}</p>
    </section>
    <p><a href="https://wa.me/4525882558" rel="noopener">${tr("Spørgsmål? Skriv til os på WhatsApp", "Questions? Message us on WhatsApp", "Fragen? Schreibt uns auf WhatsApp")}</a></p>`;
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    const close = () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", event => { if (event.target.closest("a")) close(); });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) { close(); toggle.focus(); }
    });
  }
})();

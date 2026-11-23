/* Policies page. Danish review drafts (2026-11-23) — Mainframe source:
   03_THY_OAK_HOUSES/04_Direct_Booking_Website/specs/2026-11-23-afbestillingsvilkaar-draft.md
   03_THY_OAK_HOUSES/04_Direct_Booking_Website/specs/2026-11-23-privatlivspolitik-draft.md
   Edit the Mainframe drafts first, then mirror here. EN/DE follow after Brian's review. */
(() => {
  const { tr } = I18N;
  const mail = `<a href="mailto:brian@thyoakhouses.dk">brian@thyoakhouses.dk</a>`;
  const wa = `<a href="https://wa.me/4525882558" rel="noopener">WhatsApp +45 25 88 25 58</a>`;
  document.title = `${I18N.s("footPolicies")} · Thy Oak Houses`;
  const main = document.getElementById("main");
  main.classList.add("policy");
  main.innerHTML = `
    <h1>${I18N.s("footPolicies")}</h1>
    <p class="draft-note">${tr(
      "Udkast til gennemsyn. Direkte booking er endnu ikke åben, og teksterne kan ændre sig før lancering.",
      "Draft for review — currently available in Danish only. Direct booking is not yet open.",
      "Entwurf zur Prüfung — derzeit nur auf Dänisch verfügbar. Direktbuchungen sind noch nicht möglich.")}</p>

    <section id="afbestilling" lang="da">
      <h2>Booking og afbestilling</h2>
      <p>Du lejer direkte af os, Brian og Mona — ikke gennem en platform. Her er reglerne for booking, betaling og afbestilling. De gælder for bookinger på thyoakhouses.dk. Har du booket via Airbnb, gælder Airbnbs vilkår og den afbestillingspolitik, der stod på opslaget, da du bookede.</p>

      <h3>Sådan booker du</h3>
      <p>Du sender en bookingforespørgsel med datoer og antal gæster. Vi godkender den som regel samme dag. Bookingen er først bindende, når du har fået en skriftlig bekræftelse fra os.</p>
      <p>Mindste ophold er 2 nætter. Ønsker du mere end 30 nætter, så skriv til os.</p>

      <h3>Betaling</h3>
      <ul>
        <li>Du betaler hele beløbet 14 dage før ankomst. Vi gemmer dit kort sikkert via vores betalingsudbyder og trækker beløbet automatisk.</li>
        <li>Booker du mindre end 14 dage før ankomst, betaler du hele beløbet med det samme.</li>
        <li>Prisen, du ser ved booking, er den endelige pris inkl. rengøring. Der er intet platformgebyr.</li>
        <li>Hvis betalingen ikke kan gennemføres, giver vi dig besked og 3 dage til at betale. Ellers bortfalder bookingen.</li>
      </ul>

      <h3>Afbestilling</h3>
      <table>
        <thead><tr><th>Hvornår du afbestiller</th><th>Hvad du får tilbage</th></tr></thead>
        <tbody>
          <tr><td>Mere end 14 dage før ankomst</td><td>Hele beløbet</td></tr>
          <tr><td>14 dage eller mindre før ankomst</td><td>Intet</td></tr>
          <tr><td>Hvis du ikke møder op</td><td>Intet</td></tr>
        </tbody>
      </table>
      <p>Ankomstdagen regnes fra kl. 16 dansk tid. Afbestiller du fx et ophold med ankomst 1. juli, skal det ske senest 16. juni.</p>
      <p>Du afbestiller ved at skrive til os på ${mail} eller ${wa}, eller via linket i din bookingbekræftelse. Pengene sendes tilbage til det kort, du betalte med, normalt inden for 5–10 hverdage.</p>
      <p>Afrejser du før tid, refunderer vi ikke de resterende nætter. Kan vi leje dem ud til andre, finder vi en løsning med dig.</p>

      <h3>Ingen fortrydelsesret</h3>
      <p>Leje af feriebolig på bestemte datoer er undtaget fra den 14-dages fortrydelsesret ved køb på nettet (forbrugeraftalelovens § 18, stk. 2, nr. 12). Afbestilling følger derfor reglerne ovenfor.</p>

      <h3>Ændring af datoer</h3>
      <p>Vil du flytte dit ophold, så skriv til os. Er de nye datoer ledige, flytter vi bookingen og regulerer prisen. Flytning senere end 14 dage før den oprindelige ankomst kræver vores accept og behandles som en afbestilling, hvis vi ikke kan finde en løsning.</p>

      <h3>Hvis vi må aflyse</h3>
      <p>Skulle vi blive nødt til at aflyse — fx på grund af skade på huset — får du hele beløbet tilbage med det samme, og vi hjælper gerne med at finde et andet sted.</p>

      <h3>Vejr og forhold uden for vores kontrol</h3>
      <p>Vind, regn og storm er en del af Thy, og dårligt vejr giver ikke ret til refusion. Hvis myndighederne forbyder rejsen eller opholdet, eller huset ikke kan bruges af årsager uden for din kontrol, refunderer vi det, du har betalt for de berørte nætter.</p>
      <p>Vi anbefaler en rejse- eller afbestillingsforsikring, hvis du vil være dækket mod sygdom og andet, der kan forhindre dig i at rejse.</p>

      <h3>Under opholdet</h3>
      <ul>
        <li>Indtjekning fra kl. 16, udtjekning senest kl. 12.</li>
        <li>Højst 4 gæster i Tiny Oak House og 5 i Ocean Oak House, børn medregnet.</li>
        <li>Ingen husdyr, ingen rygning, ingen fester.</li>
        <li>Huset afleveres rengjort som beskrevet i husets vejledning.</li>
        <li>Du hæfter for skader, der sker under opholdet ud over almindeligt slid. Sig til med det samme, hvis noget går i stykker — så finder vi en løsning sammen.</li>
      </ul>

      <h3>Om hjemmesiden</h3>
      <p>Billeder, beskrivelser og priser på hjemmesiden kan ændre sig. Det, der står i din bookingbekræftelse, gælder for dit ophold.</p>

      <h3>Spørgsmål og klager</h3>
      <p>Skriv til os på ${mail} eller ${wa}. Kan vi ikke blive enige, kan du klage til Nævnenes Hus, Toldboden 2, 8800 Viborg — <a href="https://naevneneshus.dk" rel="noopener">naevneneshus.dk</a>. Dansk ret gælder.</p>
      <address>Udlejere: Brian Holm Lagoni og Mona Holm Lagoni, Faddersbøl Bro 17, 7700 Thisted.</address>
    </section>

    <section id="privatliv" lang="da">
      <h2>Privatlivspolitik</h2>
      <p>Her kan du læse, hvilke oplysninger vi indsamler, når du besøger thyoakhouses.dk, skriver til os eller booker et ophold — hvad vi bruger dem til, hvem der hjælper os med det, og hvordan du får indsigt i eller sletter dine oplysninger.</p>

      <h3>1. Hvem vi er</h3>
      <p>Thy Oak Houses er to feriehuse i Nationalpark Thy, som vi udlejer som privatpersoner. Vi er dataansvarlige for de oplysninger, vi behandler om dig:</p>
      <address>Brian Holm Lagoni og Mona Holm Lagoni<br>Faddersbøl Bro 17, 7700 Thisted<br>E-mail: ${mail}<br>${wa}</address>

      <h3>2. Hvilke oplysninger vi indsamler</h3>
      <p><strong>Når du skriver til os</strong> (WhatsApp, e-mail eller telefon): dit navn, telefonnummer eller e-mail, de datoer og det antal gæster, du spørger om, og det, du skriver i beskeden.</p>
      <p><strong>Når du booker:</strong> navn, e-mail, telefonnummer, adresse, antal voksne og børn, ankomst- og afrejsedato, beskeder mellem os under opholdet og betalingsoplysninger. Selve kortoplysningerne håndteres af betalingsudbyderen — vi ser og gemmer aldrig dit kortnummer.</p>
      <p><strong>Når du besøger hjemmesiden:</strong> vores hostingudbyder registrerer tekniske oplysninger som IP-adresse, browser og tidspunkt, fordi det er nødvendigt for at levere siden og beskytte den mod misbrug. Vi bruger ikke analyseværktøjer, annoncesporing eller sociale medie-pixels.</p>
      <p>Vi har ingen kameraer, lyd- eller støjmålere i eller ved husene.</p>

      <h3>3. Hvad vi bruger oplysningerne til — og hvorfor vi må</h3>
      <table>
        <thead><tr><th>Formål</th><th>Retsgrundlag (GDPR art. 6)</th></tr></thead>
        <tbody>
          <tr><td>Besvare din henvendelse og give dig et tilbud</td><td>Forberedelse af en aftale (stk. 1, litra b)</td></tr>
          <tr><td>Gennemføre din booking: bekræftelse, betaling, praktisk info, rengøring mellem ophold</td><td>Opfyldelse af lejeaftalen (stk. 1, litra b)</td></tr>
          <tr><td>Opbevare bookinger og betalinger af hensyn til skat og regnskab</td><td>Retlig forpligtelse (stk. 1, litra c)</td></tr>
          <tr><td>Drive og sikre hjemmesiden</td><td>Vores legitime interesse (stk. 1, litra f)</td></tr>
          <tr><td>Vise gæsteanmeldelser på hjemmesiden — fornavn, profilbillede, dato og tekst, som gæsten selv har offentliggjort på Airbnb</td><td>Vores legitime interesse i at vise, hvad tidligere gæster har oplevet (stk. 1, litra f)</td></tr>
        </tbody>
      </table>
      <p>Vi sender ikke nyhedsbreve eller markedsføring, og vi sælger aldrig dine oplysninger. Vi træffer ingen automatiske afgørelser om dig.</p>
      <p>Hvis du ikke vil have din anmeldelse eller dit billede vist her, så skriv til os, så fjerner vi det med det samme.</p>

      <h3>4. Hvor længe vi gemmer dem</h3>
      <ul>
        <li><strong>Henvendelser, der ikke fører til en booking:</strong> slettes senest 12 måneder efter vores sidste kontakt.</li>
        <li><strong>Bookinger og betalinger:</strong> så længe skattereglerne kræver det — som udgangspunkt 5 år efter udgangen af det år, opholdet fandt sted.</li>
        <li><strong>Anmeldelser på hjemmesiden:</strong> så længe de vises, eller indtil du beder os fjerne dem.</li>
        <li><strong>Tekniske logdata hos hostingudbyderen:</strong> efter udbyderens korte standardfrister.</li>
      </ul>

      <h3>5. Hvem vi deler oplysningerne med</h3>
      <p>Vi bruger nogle få udbydere, som behandler oplysninger på vores vegne og kun til de formål, vi beskriver her:</p>
      <ul>
        <li><strong>Hospitable</strong> — bookingsystem, kalender og beskeder til gæster.</li>
        <li><strong>Stripe</strong> — håndterer kortbetalingen. Vi er selv sælger over for dig, og Stripe behandler betalingen på vores vegne.</li>
        <li><strong>Cloudflare</strong> — hosting af hjemmesiden, domænet og kortfunktionen på husenes sider.</li>
        <li><strong>WhatsApp (Meta)</strong> — hvis du vælger at skrive til os der.</li>
        <li><strong>Google</strong> — kalender til planlægning af rengøring (kun navn og datoer).</li>
        <li><strong>OpenStreetMap</strong> — kortet på husenes sider hentes fra OpenStreetMaps servere, som derved ser din IP-adresse.</li>
      </ul>
      <p>Hvis du har booket via Airbnb eller en anden platform, gælder den platforms egen privatlivspolitik for de oplysninger, den indsamler.</p>
      <p>Vi videregiver kun oplysninger til myndigheder, hvis loven kræver det.</p>

      <h3>6. Overførsel uden for EU</h3>
      <p>Flere af udbyderne er amerikanske. Overførsler sker på grundlag af EU-US Data Privacy Framework, hvor udbyderen er certificeret, og ellers EU-Kommissionens standardkontraktbestemmelser.</p>

      <h3>7. Cookies og lokal lagring</h3>
      <p>Hjemmesiden sætter ingen cookies. Vi gemmer kun dit sprogvalg (dansk, engelsk eller tysk) i din browser, så siden husker det næste gang. Det sendes ikke til os, og du kan slette det ved at rydde browserdata.</p>
      <p>Hvis vi senere tilføjer statistik eller lignende, spørger vi om dit samtykke først og opdaterer denne side.</p>

      <h3>8. Dine rettigheder</h3>
      <p>Du har ret til at:</p>
      <ul>
        <li>få indsigt i de oplysninger, vi har om dig</li>
        <li>få forkerte oplysninger rettet</li>
        <li>få oplysninger slettet, når vi ikke længere skal bruge dem</li>
        <li>få behandlingen begrænset</li>
        <li>få dine oplysninger udleveret i et almindeligt format (dataportabilitet)</li>
        <li>gøre indsigelse mod behandling, der bygger på vores legitime interesse — fx visning af din anmeldelse</li>
      </ul>
      <p>Skriv til os på ${mail} eller ${wa}. Vi svarer inden for 30 dage.</p>
      <p>Du kan også klage til Datatilsynet, Carl Jacobsens Vej 35, 2500 Valby — <a href="https://www.datatilsynet.dk" rel="noopener">datatilsynet.dk</a>.</p>

      <h3>9. Børn</h3>
      <p>Hjemmesiden henvender sig ikke til børn. Om børn under et ophold registrerer vi kun det antal og den alder, den voksne, der booker, oplyser.</p>

      <h3>10. Ændringer</h3>
      <p>Vi opdaterer denne side, når vores praksis ændrer sig. Væsentlige ændringer for kommende gæster skriver vi direkte til dem.</p>
    </section>`;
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

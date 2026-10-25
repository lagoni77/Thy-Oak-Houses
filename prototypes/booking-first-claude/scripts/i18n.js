/* Thy Oak Houses — shared language layer. Danish is the default; English and German are opt-in.
   Language: ?lang=da|en|de in the URL → localStorage "toh-lang" → "da".
   Exposes window.I18N for the page scripts:
     lang / en / de / locale   current language, flags, date+number locale (da-DK · en-GB · de-DE)
     tr(da, en, de)       inline triple — returns the string for the current language.
                          A missing/empty de falls back to en, never to blank.
     dec(n, d)            decimal formatting (4,96 in da and de · 4.96 in en)
     localize(base, en, de)  deep-merges the English, then the German, override object onto Danish data
                          (arrays merge by index, null keeps the value underneath: German falls back to English)
     s(key)               shared header/footer/meta strings
     apply()              translates [data-i18n] nodes, fills language-switcher slots
   Load this before every other script. */
(() => {
  "use strict";
  const KEY = "toh-lang", OK = ["da", "en", "de"];
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const write = v => { try { localStorage.setItem(KEY, v); return read() === v; } catch (e) { return false; } };

  const fromUrl = new URLSearchParams(location.search).get("lang");
  let persisted = true;
  let lang = "da";
  if (OK.includes(fromUrl)) { lang = fromUrl; persisted = write(lang); }
  else { const saved = read(); if (OK.includes(saved)) lang = saved; }
  const en = lang === "en", de = lang === "de";
  document.documentElement.lang = lang;

  const has = v => v != null && v !== "";
  const tr = (da, e, g) => (de ? (has(g) ? g : e) : en ? e : da);
  const dec = (n, d) => (n == null ? "–" : n.toFixed(d).replace(".", en ? "." : ","));

  /* Shared header / footer / meta strings: key → [da, en, de]. */
  const D = {
    skip: ["Spring til indhold", "Skip to content", "Zum Inhalt springen"],
    noscript: ["Denne prototype kræver JavaScript.", "This prototype requires JavaScript.", "Dieser Prototyp benötigt JavaScript."],
    protoPrice: ["Prototype v3 · priser er demo · sammenlign:", "Prototype v3 · prices are demo · compare:", "Prototyp v3 · Preise sind Demo · Vergleich:"],
    protoAbout: ["Prototype v3 · Om os", "Prototype v3 · About us", "Prototyp v3 · Über uns"],
    brandSmall: ["Nationalpark Thy", "Thy National Park", "Nationalpark Thy"],
    navLabel: ["Hovedmenu", "Main menu", "Hauptmenü"],
    navPlace: ["Stedet", "The place", "Der Ort"],
    navAbout: ["Om os", "About us", "Über uns"],
    menu: ["Menu", "Menu", "Menü"],
    cta: ["Find jeres hus", "Find your house", "Euer Haus finden"],
    footBlurb: ["To huse i Nationalpark Thy, Nordjylland.", "Two houses in Thy National Park, North Jutland.", "Zwei Häuser im Nationalpark Thy, Nordjütland."],
    footHouses: ["Husene", "The houses", "Die Häuser"],
    footAbout: ["Om os", "About us", "Über uns"],
    footMail: ["kontakt-e-mail mangler", "contact email missing", "Kontakt-E-Mail fehlt"],
    footPolicies: ["Politikker", "Policies", "Richtlinien"],
    footCancel: ["afbestilling", "cancellation", "Stornierung"],
    footPrivacy: ["privatliv", "privacy", "Datenschutz"],
    footLegal: ["Forhåndsvisning · booking er endnu ikke tilgængelig", "Preview · booking is not available yet", "Vorschau · Buchung ist noch nicht verfügbar"],
    langLabel: ["Sprog", "Language", "Sprache"],
    titleFront: ["Thy Oak Houses · To huse ved Nationalpark Thy og Vesterhavet", "Thy Oak Houses · Two houses by Thy National Park and the North Sea", "Thy Oak Houses · Zwei Häuser am Nationalpark Thy und an der Nordsee"],
    descFront: ["Tiny Oak House og Ocean Oak House i Nationalpark Thy. Book direkte hos Brian og Mona.", "Tiny Oak House and Ocean Oak House in Thy National Park. Book direct with Brian and Mona.", "Tiny Oak House und Ocean Oak House im Nationalpark Thy. Bucht direkt bei Brian und Mona."],
    titleTiny: ["Tiny Oak House · Thy Oak Houses", "Tiny Oak House · Thy Oak Houses", "Tiny Oak House · Thy Oak Houses"],
    descTiny: ["Tiny Oak House — lille hus i Nationalpark Thy, 5 minutter til Cold Hawaii. 4 gæster, 1 soveværelse + hems, 1 bad.", "Tiny Oak House — a small house in Thy National Park, 5 minutes to Cold Hawaii. 4 guests, 1 bedroom + sleeping lofts, 1 bathroom.", "Tiny Oak House — kleines Haus im Nationalpark Thy, 5 Minuten bis Cold Hawaii. 4 Gäste, 1 Schlafzimmer + Schlafgalerien, 1 Bad."],
    titleOcean: ["Ocean Oak House · Thy Oak Houses", "Ocean Oak House · Thy Oak Houses", "Ocean Oak House · Thy Oak Houses"],
    descOcean: ["Ocean Oak House — moderne sommerhus i Vorupør Klit, 1 km til Vesterhavet. 5 gæster, 3 soveværelser, 1 bad.", "Ocean Oak House — modern holiday home in Vorupør Klit, 1 km to the North Sea. 5 guests, 3 bedrooms, 1 bathroom.", "Ocean Oak House — modernes Ferienhaus in Vorupør Klit, 1 km bis zur Nordsee. 5 Gäste, 3 Schlafzimmer, 1 Bad."],
    titleFrontB: ["Thy Oak Houses · Forside B", "Thy Oak Houses · Front page B", "Thy Oak Houses · Startseite B"],
    descFrontB: ["Forside-variant B: Casa Alondras typografi og komposition i TOH's farver og fotos.", "Front-page variant B: Casa Alondra's typography and composition in TOH's colours and photos.", "Startseiten-Variante B: Typografie und Komposition von Casa Alondra in den Farben und Fotos von TOH."],
    titleAbout: ["Om os · Thy Oak Houses", "About us · Thy Oak Houses", "Über uns · Thy Oak Houses"],
    descAbout: ["Brian og Mona — værterne bag Tiny Oak House og Ocean Oak House i Nationalpark Thy.", "Brian and Mona — the hosts behind Tiny Oak House and Ocean Oak House in Thy National Park.", "Brian und Mona — die Gastgeber von Tiny Oak House und Ocean Oak House im Nationalpark Thy."]
  };
  const s = k => (D[k] ? (de ? (has(D[k][2]) ? D[k][2] : D[k][1]) : D[k][en ? 1 : 0]) : k);

  /* Deep merge of an override onto the data beneath it. null/undefined keeps the base value. */
  const merge = (b, e) => {
    if (e == null) return b;
    if (Array.isArray(b)) return Array.isArray(e) ? b.map((x, i) => (i < e.length ? merge(x, e[i]) : x)) : b;
    if (b && typeof b === "object") {
      const o = { ...b };
      for (const k in e) o[k] = k in b ? merge(b[k], e[k]) : e[k];
      return o;
    }
    return e;
  };
  const localize = (base, overEn, overDe) => {
    let o = base;
    if ((en || de) && overEn) o = merge(o, overEn); // German builds on the English layer, so a missing DE string shows English
    if (de && overDe) o = merge(o, overDe);
    return o;
  };

  /* Language switcher: slots are <div class="lang-switch" data-lang-slot> in the page header and mobile menu. */
  const fillSlots = () => {
    document.querySelectorAll("[data-lang-slot]").forEach(el => {
      if (el.dataset.ready) return;
      el.dataset.ready = "1";
      el.setAttribute("role", "group");
      el.setAttribute("aria-label", s("langLabel"));
      el.innerHTML = [["da", "DA", "Dansk"], ["en", "EN", "English"], ["de", "DE", "Deutsch"]].map(([c, t, name]) =>
        `<button type="button" data-lang="${c}" lang="${c}" title="${name}" aria-pressed="${c === lang}">${t}</button>`).join("");
    });
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lang]");
    if (!b) return;
    const next = b.dataset.lang;
    if (next === lang) return;
    const u = new URL(location.href);
    if (write(next)) u.searchParams.delete("lang"); else u.searchParams.set("lang", next);
    // Same URL (e.g. with a #hash and storage working) → assigning href would only be a fragment jump, so reload.
    if (u.toString() === location.href) location.reload(); else location.href = u.toString();
  });

  const apply = () => {
    fillSlots();
    if (lang !== "da") {
      document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = s(el.dataset.i18n); });
      document.querySelectorAll("[data-i18n-attr]").forEach(el => {
        const [attr, key] = el.dataset.i18nAttr.split(":");
        el.setAttribute(attr, s(key));
      });
    }
    // Storage blocked: carry the language on internal links so it survives navigation.
    if (lang !== "da" && !persisted) {
      document.querySelectorAll("a[href]").forEach(a => {
        const h = a.getAttribute("href");
        if (!h || h[0] === "#" || /^(mailto:|tel:|[a-z]+:\/\/)/i.test(h)) return;
        const u = new URL(h, location.href);
        if (u.origin !== location.origin) return;
        u.searchParams.set("lang", lang);
        a.setAttribute("href", u.pathname + u.search + u.hash);
      });
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();

  window.I18N = { lang, en, de, locale: de ? "de-DE" : en ? "en-GB" : "da-DK", tr, dec, s, localize, merge, apply };
})();

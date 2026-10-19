/* Thy Oak Houses — booking-first prototype (Claude variant)
   Three parts: nav toggle, gallery + full gallery, booking slot.
   The booking slot talks only to `BookingEngine` — swap that object for
   Lodgify / Hospitable without touching the page markup. */

(function () {
  "use strict";

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- Gallery ---------- */
  var gallery = document.querySelector("[data-gallery]");
  if (gallery) initGallery(gallery);

  function initGallery(root) {
    var thumbs = Array.prototype.slice.call(root.querySelectorAll(".thumb"));
    var images = thumbs.map(function (t) {
      var img = t.querySelector("img");
      return { src: img.getAttribute("src"), alt: img.getAttribute("alt") };
    });
    var stageImg = root.querySelector(".gallery__stage img");
    var counter = root.querySelector(".gallery__counter");
    var live = root.querySelector("[data-gallery-live]");
    var index = 0;

    function show(i, announce) {
      index = (i + images.length) % images.length;
      stageImg.src = images[index].src;
      stageImg.alt = images[index].alt;
      thumbs.forEach(function (t, n) { t.setAttribute("aria-current", n === index ? "true" : "false"); });
      counter.textContent = (index + 1) + " / " + images.length;
      if (announce) live.textContent = "Billede " + (index + 1) + " af " + images.length + ": " + images[index].alt;
    }

    thumbs.forEach(function (t, n) { t.addEventListener("click", function () { show(n, true); }); });
    root.querySelector(".gallery__nav--prev").addEventListener("click", function () { show(index - 1, true); });
    root.querySelector(".gallery__nav--next").addEventListener("click", function () { show(index + 1, true); });

    // Swipe on the stage (mobile)
    var stage = root.querySelector(".gallery__stage");
    var startX = null;
    stage.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1), true);
      startX = null;
    });

    // Full gallery dialog
    var dialog = document.getElementById("lightbox");
    var lbImg = dialog.querySelector(".lightbox__body img");
    var lbCaption = dialog.querySelector(".lightbox__caption");
    var lbCount = dialog.querySelector(".lightbox__count");
    var lbIndex = 0;
    var opener = null;

    function lbShow(i) {
      lbIndex = (i + images.length) % images.length;
      lbImg.src = images[lbIndex].src;
      lbImg.alt = images[lbIndex].alt;
      lbCaption.textContent = images[lbIndex].alt;
      lbCount.textContent = (lbIndex + 1) + " / " + images.length;
    }
    function lbOpen(e) {
      opener = e.currentTarget;
      lbShow(index);
      dialog.showModal();
      dialog.querySelector(".lightbox__close").focus();
    }
    root.querySelectorAll("[data-open-gallery]").forEach(function (b) { b.addEventListener("click", lbOpen); });
    dialog.querySelector(".lightbox__close").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector(".gallery__nav--prev").addEventListener("click", function () { lbShow(lbIndex - 1); });
    dialog.querySelector(".gallery__nav--next").addEventListener("click", function () { lbShow(lbIndex + 1); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); lbShow(lbIndex - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); lbShow(lbIndex + 1); }
    });
    // Escape closes natively; restore focus and sync the page gallery.
    dialog.addEventListener("close", function () {
      show(lbIndex, false);
      if (opener) opener.focus();
    });

    show(0, false);
  }

  /* ---------- Booking engine (prototype mock) ----------
     Contract: quote({propertyId, arrival, departure, guests}) → Promise of
       { status: "available", total, nights, currency, feesNote }
       { status: "unavailable" }
     Rejects on engine failure. Force states with ?engine=fail | slow | unavailable */
  var params = new URLSearchParams(location.search);

  var BookingEngine = {
    name: "Prototype-mock",
    quote: function (req) {
      var mode = params.get("engine");
      var delay = mode === "slow" ? 2600 : 900;
      return new Promise(function (resolve, reject) {
        setTimeout(function () {
          if (mode === "fail") return reject(new Error("engine_unreachable"));
          var nights = diffNights(req.arrival, req.departure);
          if (mode === "unavailable" || overlapsDemoBlock(req.arrival, req.departure)) {
            return resolve({ status: "unavailable" });
          }
          // DEMO ONLY — not a real price. Real totals come from the booking engine.
          var demoTotal = Math.round((nights * 1000 + 450) / 50) * 50;
          resolve({ status: "available", total: demoTotal, nights: nights, currency: "DKK", feesNote: "inkl. slutrengøring og gebyrer", demo: true });
        }, delay);
      });
    }
  };

  function overlapsDemoBlock(a, d) {
    // Demo: every stay touching the 10th–14th of any month is "booked".
    for (var t = new Date(a); t < new Date(d); t.setDate(t.getDate() + 1)) {
      var day = t.getDate();
      if (day >= 10 && day <= 14) return true;
    }
    return false;
  }

  function diffNights(a, d) {
    return Math.round((Date.parse(d) - Date.parse(a)) / 86400000);
  }

  /* ---------- Booking slot ---------- */
  var form = document.querySelector("[data-booking]");
  if (form) initBooking(form);

  function initBooking(form) {
    var cfg = JSON.parse(document.getElementById("property-config").textContent);
    var arrival = form.querySelector("#bk-arrival");
    var departure = form.querySelector("#bk-departure");
    var guests = form.querySelector("#bk-guests");
    var price = form.querySelector(".bk-price");
    var button = form.querySelector("button[type=submit]");
    var help = form.querySelector(".bk-help");
    var pending = null;
    var lastQuote = null;

    var today = isoDate(new Date());
    arrival.min = today;
    departure.min = today;

    function setError(input, msg) {
      var el = document.getElementById(input.id + "-error");
      if (msg) {
        el.textContent = msg;
        el.classList.add("is-visible");
        input.setAttribute("aria-invalid", "true");
      } else {
        el.textContent = "";
        el.classList.remove("is-visible");
        input.removeAttribute("aria-invalid");
      }
    }

    function setPrice(html, warn) {
      price.innerHTML = html;
      price.classList.toggle("bk-price--warn", !!warn);
    }

    function resetButton() {
      button.textContent = "Tjek ledighed";
      button.removeAttribute("aria-disabled");
      button.dataset.state = "check";
      help.hidden = true;
      lastQuote = null;
    }

    // Validation mirrors engine rules the page can know about (min/max guests,
    // date order). Final authority stays with the engine.
    function validate(showMissing) {
      var ok = true;
      setError(arrival, null); setError(departure, null); setError(guests, null);

      if (arrival.value && arrival.value < today) { setError(arrival, "Ankomst kan ikke ligge i fortiden."); ok = false; }
      if (arrival.value && departure.value && departure.value <= arrival.value) {
        setError(departure, "Afrejse skal være efter ankomst."); ok = false;
      } else if (arrival.value && departure.value && diffNights(arrival.value, departure.value) < cfg.minNights) {
        setError(departure, "Mindst " + cfg.minNights + " nætter."); ok = false;
      }
      if (guests.value && Number(guests.value) > cfg.maxGuests) {
        setError(guests, cfg.name + " har plads til højst " + cfg.maxGuests + " gæster." + (cfg.altName ? " Se evt. " + cfg.altName + "." : ""));
        ok = false;
      }
      if (showMissing) {
        if (!arrival.value) { setError(arrival, "Vælg ankomstdato."); ok = false; }
        if (!departure.value) { setError(departure, "Vælg afrejsedato."); ok = false; }
        if (!guests.value) { setError(guests, "Vælg antal gæster."); ok = false; }
      }
      return ok;
    }

    function idlePrice() {
      if (!arrival.value && !departure.value) setPrice('<p class="bk-price__main">Vælg datoer for samlet pris</p>');
      else if (!arrival.value || !departure.value) setPrice('<p class="bk-price__main">Vælg ' + (arrival.value ? "afrejse" : "ankomst") + ' for samlet pris</p><p class="bk-price__sub">Datoperioden er ikke komplet endnu.</p>');
      else setPrice('<p class="bk-price__main">Tryk “Tjek ledighed” for samlet pris</p>');
    }

    function onChange(e) {
      if (e.target === arrival && arrival.value) {
        departure.min = arrival.value;
        if (departure.value && departure.value <= arrival.value) departure.value = "";
      }
      resetButton();
      validate(false);
      idlePrice();
    }
    [arrival, departure, guests].forEach(function (el) { el.addEventListener("change", onChange); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (button.dataset.state === "continue" && lastQuote) {
        setPrice(price.innerHTML + '<p class="bk-price__sub"><strong>Prototype:</strong> her overtager booking-motoren (betaling og bekræftelse).</p>');
        return;
      }
      if (pending) return;
      if (!validate(true)) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }
      button.setAttribute("aria-disabled", "true");
      button.textContent = "Tjekker…";
      setPrice('<p class="bk-price__main"><span class="bk-spinner" aria-hidden="true"></span>Henter pris og ledighed…</p>');

      var req = { propertyId: cfg.id, arrival: arrival.value, departure: departure.value, guests: Number(guests.value) };
      pending = BookingEngine.quote(req).then(function (q) {
        button.removeAttribute("aria-disabled");
        if (q.status === "unavailable") {
          resetButton();
          setPrice('<p class="bk-price__main">Ikke ledigt i den periode</p><p class="bk-price__sub">Prøv andre datoer — eller se ' + cfg.altLink + '.</p>', true);
          setError(arrival, "Huset er optaget i de valgte datoer.");
          arrival.focus();
          return;
        }
        lastQuote = q;
        var total = q.total.toLocaleString("da-DK");
        setPrice(
          '<p class="bk-price__main"><strong>' + total + ' kr.</strong> i alt' + (q.demo ? '<span class="bk-price__demo">Demo</span>' : "") + '</p>' +
          '<p class="bk-price__sub">' + q.nights + ' ' + (q.nights === 1 ? "nat" : "nætter") + ' · ' + req.guests + ' ' + (req.guests === 1 ? "gæst" : "gæster") + ' · ' + q.feesNote + '</p>'
        );
        button.textContent = "Fortsæt til booking";
        button.dataset.state = "continue";
      }).catch(function () {
        resetButton();
        setPrice('<p class="bk-price__main">Vi kunne ikke hente pris og ledighed lige nu</p><p class="bk-price__sub">Intet er booket. Prøv igen om lidt.</p>', true);
        help.hidden = false;
      }).then(function () { pending = null; });
    });

    idlePrice();
    resetButton();

    /* Mobile booking bar: visible until the booking card is on screen */
    var bar = document.querySelector(".mobile-bar");
    var card = document.getElementById("booking");
    if (bar && card) {
      document.body.classList.add("has-mobile-bar");
      var syncBar = function () {
        var rect = card.getBoundingClientRect();
        bar.hidden = rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
      };
      window.addEventListener("scroll", syncBar, { passive: true });
      window.addEventListener("resize", syncBar);
      syncBar();
      bar.querySelector("a").addEventListener("click", function (e) {
        e.preventDefault();
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        setTimeout(function () { arrival.focus({ preventScroll: true }); }, reduce ? 0 : 450);
      });
    }

    // Final prompt + anchors → focus the booking card
    document.querySelectorAll("[data-to-booking]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        card.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(function () { arrival.focus({ preventScroll: true }); }, 450);
      });
    });
  }

  function isoDate(d) {
    var z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return z.toISOString().slice(0, 10);
  }
})();

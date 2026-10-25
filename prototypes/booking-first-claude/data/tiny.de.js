/* Tiny Oak House — German overrides for data/tiny.js. Merged by I18N.localize() on top of the English layer:
   objects merge by key, arrays by index, null keeps the value underneath (icons, names, numbers).
   Anything missing here shows in English, never blank. Addressing: ihr/euch, matching the Danish "I/jer".
   Guest reviews stay in Danish on purpose — only the metadata line is translated. */
window.LISTING_DE = window.LISTING_DE || {};
window.LISTING_DE.tiny = {
  place: "Nationalpark Thy · 5 Minuten bis Cold Hawaii",
  kind: "Ganzes Haus im Nationalpark Thy, Dänemark",
  facts: ["4 Gäste", "1 Schlafzimmer + 2 Schlafgalerien", "3 Betten", "1 Bad"],
  guestNote: "Nicht geeignet für Babys unter 2 Jahren (Treppen zu den Schlafgalerien).",
  capAlt: { text: "Ocean Oak House bietet Platz für 5." },

  highlights: [
    { title: "Selbst-Check-in", text: "Checkt mit der Schlüsselbox selbst ein, ab 16:00 Uhr." },
    { title: "Feuerstelle unter freiem Himmel", text: "Private Terrasse und Garten mit Feuerstelle." },
    { title: "5 Minuten bis Cold Hawaii", text: "Rad- und Wanderwege beginnen direkt an der Tür." }
  ],

  notice: { title: "Treppen zu den Schlafgalerien", text: "Das Haus ist für Babys unter 2 Jahren nicht geeignet. Habt ihr kleine Kinder dabei, seid an den Treppen bitte besonders aufmerksam." },

  situationMap: {
    title: "So liegt das Haus",
    alt: "Illustrierte Übersichtskarte von Tiny Oak House zwischen Vorupørvej und Faddersbøl Bro mit Garten, Feuerstelle und Parkplatz",
    caption: "Das Haus liegt zwischen Vorupørvej und Faddersbøl Bro. Die Karte zeigt den Garten, die Feuerstelle und den einen Parkplatz."
  },

  intro: "Ein kleines, durchdachtes Haus für Paare und kleine Familien, die nah an Natur und Meer wohnen möchten.",
  description: [
    "Tiny Oak House ist ein modernes Tiny House im Gewand einer alten Hütte. Es steht auf dem Grundstück von Brian & Mona in einem kleinen Dorf — nah genug an der Straße, dass der ganze Nationalpark Thy in Reichweite ist, und weit genug weg, dass man nur den Wind hört.",
    "Drinnen gibt es einen Wohnbereich mit Küche und Sitzecke, ein Schlafzimmer, ein Bad und zwei Schlafgalerien. Die Details sind durchdacht, die Materialien hochwertig.",
    "Der Morgen beginnt mit Kaffee auf der Terrasse — French Press, Filterkaffee oder Nespresso. Der Nachmittag gehört dem Meer oder den Dünen — mit dem Auto sind es fünf Minuten bis zu den Wellen von Cold Hawaii.",
    "Der Abend versammelt sich um die Feuerstelle unter freiem Himmel. Von Mitte August bis Mitte September hört man von der Terrasse aus Rothirsche in der Brunft."
  ],

  story: { title: "Feuerstelle, Sternenhimmel und Cold Hawaii", alt: "Tiny Oak House zur blauen Stunde mit warmem Licht in den Fenstern", quote: "Eine Mischung aus gutem Geschmack, Raffinesse und Funktionalität." },

  sleep: [
    { title: "Schlafzimmer", beds: "1 Doppelbett (160 cm)" },
    { title: "Die große Schlafgalerie", beds: "1 Doppelbett (160 cm)", note: "Zugang über die Treppe" },
    { title: "Schlafgalerie über dem Wohnbereich", beds: "1 kleines Doppelbett (140 cm)", note: "Zugang über die Treppe" }
  ],

  amenities: [
    { group: "Küche und Essen", items: [[null, "Küche"], [null, "Herd"], [null, "Samsung-Backofen und Mikrowelle"], [null, "Kühlschrank, Minikühlschrank und Gefrierschrank"], [null, "French Press, Nespresso und Filterkaffee — Kaffee ist inklusive"], [null, "Wasserkocher und Toaster"], [null, "Töpfe, Pfannen, Geschirr, Besteck und Weingläser"], [null, "Öl, Salz und Pfeffer"], [null, "Esstisch"]] },
    { group: "Bad", items: [[null, "Schöne Duschkabine"], [null, "Haartrockner"], [null, "Änglamark Shampoo, Spülung und Duschgel"], [null, "Reinigungsmittel"]] },
    { group: "Schlafzimmer und Aufbewahrung", items: [[null, "Bettwäsche aus Baumwolle von Kronborg"], [null, "Zusätzliche Decken und Kissen"], [null, "Verdunkelungsvorhänge"], [null, "Handtücher, Kleiderbügel, Schrank und Kommode"]] },
    { group: "Internet und Arbeiten", items: [[null, "WLAN — 150 Mbit/s"], [null, "Ethernet-Anschluss"], [null, "Eigener Arbeitsplatz"]] },
    { group: "Unterhaltung", items: [[null, "Smart-TV"], [null, "KreaFunk Bluetooth-Lautsprecher"], [null, "Bücher und Lesestoff"], [null, "Brettspiele"]] },
    { group: "Heizen und Kühlen", items: [[null, "Klimaanlage"], [null, "Heizung"]] },
    { group: "Sicherheit", items: [[null, "Rauchmelder"], [null, "Kohlenmonoxidmelder"], [null, "Feuerlöscher"], [null, "Erste-Hilfe-Set"]] },
    { group: "Draußen", items: [[null, "Private Terrasse und Garten"], [null, "Feuerstelle"], [null, "Kräuter im Garten"], [null, "Gartenmöbel und Essplatz im Freien"], [null, "Strandzugang in der Nähe"]] },
    { group: "Parken und Ankunft", items: [[null, "Kostenloser Parkplatz am Haus"], [null, "Selbst-Check-in mit Schlüsselbox"], [null, "Eigener Eingang"], [null, "Längere Aufenthalte (ab 28 Tagen) erlaubt"]] },
    { group: "Nicht enthalten", items: [[null, "Waschmaschine"], [null, "Wäschetrockner"], [null, "Außen-Überwachungskameras"]] }
  ],
  amenitiesTop: [[null, "Küche"], [null, "WLAN — 150 Mbit/s"], [null, "Eigener Arbeitsplatz"], [null, "Kostenloser Parkplatz am Haus"], [null, "Smart-TV"], [null, "Klimaanlage"], [null, "Feuerstelle"], [null, "Private Terrasse und Garten"], [null, "French Press, Nespresso und Filterkaffee"], [null, "Rauch- und Kohlenmonoxidmelder"]],

  reviews: [
    { context: "Familie mit zwei Kindern · 5 Nächte" }, null, null, null,
    { context: "Chur, Schweiz" },
    { context: "4 Nächte" }
  ],

  map: { title: "Lage: das Gebiet um Klitmøller und Nationalpark Thy" },
  mapIntro: "Nationalpark Thy direkt von der Haustür.",
  places: [[null, null, "5 Min. mit dem Auto"], [null, "Einkaufen", "3 Min."], [null, "Wander- und Radwege", "Direkt an der Tür"], [null, "Dunkler Sternenhimmel", "Von der Terrasse"]],

  hostLine: "Tiny Oak House steht auf unserem eigenen Grundstück. Wir antworten persönlich — auf Dänisch, Englisch oder Deutsch.",

  rules: [[null, "Check-in ab 16:00 Uhr"], [null, "Check-out bis 12:00 Uhr"], [null, "Höchstens 4 Gäste"], [null, "Keine Haustiere"], [null, "Ruhezeit von 23:00 bis 07:00 Uhr"], [null, "Keine Partys · Rauchen verboten"], [null, "Ihr putzt das Haus vor der Abreise selbst"]],
  safety: [[null, "Das Haus liegt an einer Straße — Verkehr ist zu hören"], [null, "Treppen zu den Schlafgalerien · nicht geeignet für Babys unter 2 Jahren"], [null, "Rauchmelder und Kohlenmonoxidmelder"], [null, "Feuerlöscher und Erste-Hilfe-Set"]]
};

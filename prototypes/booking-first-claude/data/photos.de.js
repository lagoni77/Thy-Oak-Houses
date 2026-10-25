/* German photo alt texts. Danish alt (p.altDa, kept by photos.en.js) → German.
   Applied in place, only when the page is in German; load after photos.en.js.
   A photo missing here keeps its English alt, never a blank one. */
(() => {
  if (!window.I18N || !I18N.de || !window.LISTING_PHOTOS) return;
  const DE = {
  "Stor have med bålplads": "Großer Garten mit Feuerstelle",
  "Stue med sofa, tv og trappe op til loftet": "Wohnzimmer mit Sofa, Fernseher und Treppe hinauf zur Schlafgalerie",
  "Morgenmad på terrassen": "Frühstück auf der Terrasse",
  "Dobbeltseng på det store loft": "Doppelbett auf der großen Schlafgalerie",
  "Fuldt køkken med spiseplads": "Voll ausgestattete Küche mit Essplatz",
  "Kaffemaskine med kapsler og mælkeskummer": "Kaffemaschine mit Kapseln und Milchaufschäumer",
  "Soveværelse med 160 cm dobbeltseng": "Schlafzimmer mit 160-cm-Doppelbett",
  "Hems med en lille dobbeltseng på 140 cm": "Schlafgalerie mit kleinem 140-cm-Doppelbett",
  "Den lille hems": "Die kleine Schlafgalerie",
  "Diskret 32\" smart-tv og Bluetooth-højtaler": "Dezenter 32-Zoll-Smart-TV und Bluetooth-Lautsprecher",
  "Wi-fi QR-kode og Bluetooth-højtaler": "WLAN-QR-Code und Bluetooth-Lautsprecher",
  "Badeværelset": "Das Bad",
  "Regnbruserhoved": "Regenduschkopf",
  "Stue og køkken med hems og åben terrassedør": "Wohnzimmer und Küche mit Schlafgalerie und offener Terrassentür",
  "Fuldt udstyret køkken": "Voll ausgestattete Küche",
  "Gryder og pander i skuffen": "Töpfe und Pfannen in der Schublade",
  "Skåle, håndmixer og køkkenudstyr": "Schüsseln, Handmixer und Küchenzubehör",
  "Bestik og køkkenredskaber": "Besteck und Küchenutensilien",
  "Huset udefra i aftenlys": "Das Haus von außen im Abendlicht",
  "Morgenkaffe og boller på terrassen": "Morgenkaffee und Brötchen auf der Terrasse",
  "Sommerhuset ligger uforstyrret på en stor naturgrund": "Das Ferienhaus liegt ungestört auf einem großen Naturgrundstück",
  "Stort loungeområde med lædersofa og 55\" smart-tv": "Großer Loungebereich mit Ledersofa und 55-Zoll-Smart-TV",
  "Plads til hygge og spil": "Platz für Gemütlichkeit und Spiele",
  "Terrasse til sommeraftener": "Terrasse für Sommerabende",
  "Værelse med dobbeltseng 160 × 200 cm": "Zimmer mit Doppelbett 160 × 200 cm",
  "Værelse med to enkeltsenge": "Zimmer mit zwei Einzelbetten",
  "Værelse med seng 90 × 200 cm": "Zimmer mit Bett 90 × 200 cm",
  "Fuldt køkken": "Voll ausgestattete Küche",
  "Køkken med ovn og kogeplade": "Küche mit Backofen und Kochfeld",
  "Nespresso-maskine og stempelkande": "Nespresso-Maschine und French Press",
  "Spisebord dækket op til hele familien": "Esstisch, gedeckt für die ganze Familie",
  "Stort spisebord": "Großer Esstisch",
  "Læsehjørne foran brændeovnen": "Leseecke vor dem Kaminofen",
  "Badeværelse med vaskemaskine": "Bad mit Waschmaschine",
  "Bruseniche": "Duschkabine",
  "Stuedetalje med klitbilleder": "Wohnzimmerdetail mit Dünenbildern",
  "Rummelig entré": "Geräumiger Eingangsbereich",
  "Udstyr til de mindste": "Ausstattung für die Kleinsten",
  "Udendørs loungeområde med sofa og liggestole": "Loungebereich im Freien mit Sofa und Liegestühlen",
  "Terrasse med havestole og have": "Terrasse mit Gartenstühlen und Garten",
  "Overdækket terrasse med grill": "Überdachte Terrasse mit Grill",
  "Vorupør mole ved solnedgang": "Die Mole von Vorupør bei Sonnenuntergang",
  "Fiskerbådene ved Vorupør landingsplads": "Die Fischerboote am Landeplatz von Vorupør"
  };
  const fix = p => { if (p && p.altDa && DE[p.altDa]) p.alt = DE[p.altDa]; };
  Object.values(window.LISTING_PHOTOS.byId).forEach(fix);
  window.LISTING_PHOTOS.tiny.forEach(fix);
  window.LISTING_PHOTOS.ocean.forEach(fix);
})();

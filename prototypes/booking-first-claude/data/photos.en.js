/* English photo alt texts. Danish alt (from photos.generated.js) → English.
   Applied in place when the page is not Danish (English, and the base layer for German); load after photos.generated.js.
   The Danish alt is kept as p.altDa so photos.de.js can look its translation up. */
(() => {
  if (!window.I18N || I18N.lang === "da" || !window.LISTING_PHOTOS) return;
  const EN = {
  "Stor have med bålplads": "Large garden with a fire pit",
  "Stue med sofa, tv og trappe op til loftet": "Living room with sofa, TV and stairs up to the loft",
  "Morgenmad på terrassen": "Breakfast on the terrace",
  "Dobbeltseng på det store loft": "Double bed in the large loft",
  "Fuldt køkken med spiseplads": "Full kitchen with dining area",
  "Kaffemaskine med kapsler og mælkeskummer": "Coffee machine with capsules and milk frother",
  "Soveværelse med 160 cm dobbeltseng": "Bedroom with a 160 cm double bed",
  "Hems med en lille dobbeltseng på 140 cm": "Sleeping loft with a small 140 cm double bed",
  "Den lille hems": "The small sleeping loft",
  "Diskret 32\" smart-tv og Bluetooth-højtaler": "Discreet 32\" smart TV and Bluetooth speaker",
  "Wi-fi QR-kode og Bluetooth-højtaler": "Wi-Fi QR code and Bluetooth speaker",
  "Badeværelset": "The bathroom",
  "Regnbruserhoved": "Rain shower head",
  "Stue og køkken med hems og åben terrassedør": "Living room and kitchen with sleeping loft and open terrace door",
  "Fuldt udstyret køkken": "Fully equipped kitchen",
  "Gryder og pander i skuffen": "Pots and pans in the drawer",
  "Skåle, håndmixer og køkkenudstyr": "Bowls, hand mixer and kitchen equipment",
  "Bestik og køkkenredskaber": "Cutlery and kitchen utensils",
  "Huset udefra i aftenlys": "The house from outside in evening light",
  "Morgenkaffe og boller på terrassen": "Morning coffee and rolls on the terrace",
  "Sommerhuset ligger uforstyrret på en stor naturgrund": "The holiday home sits undisturbed on a large nature plot",
  "Stort loungeområde med lædersofa og 55\" smart-tv": "Large lounge area with leather sofa and 55\" smart TV",
  "Plads til hygge og spil": "Room to relax and play games",
  "Terrasse til sommeraftener": "Terrace for summer evenings",
  "Værelse med dobbeltseng 160 × 200 cm": "Bedroom with a 160 × 200 cm double bed",
  "Værelse med to enkeltsenge": "Bedroom with two single beds",
  "Værelse med seng 90 × 200 cm": "Bedroom with a 90 × 200 cm bed",
  "Fuldt køkken": "Full kitchen",
  "Køkken med ovn og kogeplade": "Kitchen with oven and hob",
  "Nespresso-maskine og stempelkande": "Nespresso machine and cafetière",
  "Spisebord dækket op til hele familien": "Dining table laid for the whole family",
  "Stort spisebord": "Large dining table",
  "Læsehjørne foran brændeovnen": "Reading corner in front of the wood-burning stove",
  "Badeværelse med vaskemaskine": "Bathroom with washing machine",
  "Bruseniche": "Shower cubicle",
  "Stuedetalje med klitbilleder": "Living-room detail with dune pictures",
  "Rummelig entré": "Spacious hallway",
  "Udstyr til de mindste": "Equipment for the little ones",
  "Udendørs loungeområde med sofa og liggestole": "Outdoor lounge area with sofa and sun loungers",
  "Terrasse med havestole og have": "Terrace with garden chairs and garden",
  "Overdækket terrasse med grill": "Covered terrace with barbecue",
  "Vorupør mole ved solnedgang": "Vorupør pier at sunset",
  "Fiskerbådene ved Vorupør landingsplads": "The fishing boats at Vorupør landing place"
  };
  const fix = p => { if (!p) return; if (!p.altDa) p.altDa = p.alt; if (EN[p.altDa]) p.alt = EN[p.altDa]; };
  Object.values(window.LISTING_PHOTOS.byId).forEach(fix);
  window.LISTING_PHOTOS.tiny.forEach(fix);
  window.LISTING_PHOTOS.ocean.forEach(fix);
})();

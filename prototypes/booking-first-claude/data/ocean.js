/* Ocean Oak House — listing content. Facts from 02 Mainframe/03_THY_OAK_HOUSES/01_Properties/ocean_oak_house.md
   (matched to the Airbnb listing 2026-10-19). */
window.LISTING = {
  id: "ocean",
  name: "Ocean Oak House",
  place: "Vorupør Klit · 1 km til Vesterhavet",
  kind: "Hele sommerhuset i Vorupør, Danmark",
  facts: ["5 gæster", "3 soveværelser", "4 senge", "1 bad"],
  maxGuests: 5,
  guestNote: "Højst 6 personer i alt inkl. børn og spædbørn.",
  capAlt: null,
  rating: "4,98",
  reviewCount: 61,
  airbnb: "https://www.airbnb.dk/rooms/1515234210652620750",

  /* Projection of the Mainframe photo registry: edit 02 Mainframe/03_THY_OAK_HOUSES/01_Properties/photos/,
     then run tools/project-photos.mjs. */
  photos: window.LISTING_PHOTOS.ocean,

  highlights: [
    { icon: "flame", title: "Brændeovn", text: "Hyggekrog ved brændeovnen til de kolde aftener." },
    { icon: "waves", title: "1 km til Vesterhavet", text: "Gå direkte fra huset til havet og Vorupør Landingsplads." },
    { icon: "door", title: "Selvtjek-ind", text: "Tjek selv ind med nøgleboksen efter kl. 16." }
  ],

  notice: { icon: "users", title: "Højst 5 gæster", text: "Tre soveværelser med 1 dobbeltseng og 3 enkeltsenge. Barneseng, rejseseng og høj stol kan lånes." },

  intro: "Et moderne sommerhus til familier på op til fem — med brændeovn, stor privat naturgrund og havet en kilometers gang væk.",
  description: [
    "Ocean Oak House er et moderne sommerhus indrettet med en varm atmosfære og lækre detaljer. Det ligger på en sidevej i et roligt sommerhusområde med klithede hele vejen rundt.",
    "Indenfor er der tre soveværelser, et stort opholdsrum med rummelig sofa, stort spisebord og hyggekrog ved brændeovnen. Huset er i ét plan uden trapper.",
    "Morgenen starter med Nespresso eller stempelkande og udsigt til klitterne — vinterbadeklubben mødes dagligt kl. 8:30 ved molen, hele året.",
    "Aftenen hører til ved brændeovnen, grillen på den overdækkede terrasse og en stjernehimmel uden bylys."
  ],

  story: { title: "Ro i klitten, sommer som vinter", image: "../assets/ocean/day.jpg", alt: "Ocean Oak House og naturgrunden i klart dagslys", quote: "Der er kræset for det hele, detaljerne er gennemtænkte." },

  sleep: [
    { title: "Soveværelse 1", beds: "1 dobbeltseng (160 cm)", photo: window.LISTING_PHOTOS.byId["ocean-05"].src },
    { title: "Soveværelse 2", beds: "2 enkeltsenge", photo: window.LISTING_PHOTOS.byId["ocean-06"].src },
    { title: "Soveværelse 3", beds: "1 enkeltseng", photo: window.LISTING_PHOTOS.byId["ocean-07"].src }
  ],

  amenities: [
    { group: "Køkken og spisning", items: [["utensils", "Køkken"], ["flame", "Induktionskomfur og ovn"], ["sparkle", "Opvaskemaskine"], ["fridge", "Køleskab og fryser"], ["coffee", "Nespresso og stempelkande — kaffe er inkluderet"], ["utensils", "Elkedel og brødrister"], ["utensils", "Gryder, pander, service, bestik og vinglas"], ["sparkle", "Olie, salt og peber"], ["table", "Stort spisebord"]] },
    { group: "Badeværelse og vask", items: [["washer", "Vaskemaskine"], ["shirt", "Tøjtørrestativ"], ["wind", "Hårtørrer"], ["droplet", "Änglamark shampoo og bodyshampoo"], ["sparkle", "Rengøringsprodukter"]] },
    { group: "Soveværelse og opbevaring", items: [["bed", "Sengetøj i bomuld"], ["bed", "Ekstra dyner og puder"], ["moon", "Mørklægningsgardiner"], ["shirt", "Håndklæder, bøjler, skab og kommode"]] },
    { group: "Internet og arbejde", items: [["wifi", "Wi-fi — 150 Mbit/s"], ["laptop", "Dedikeret arbejdsplads"]] },
    { group: "Underholdning", items: [["tv", "SmartTV"], ["music", "Kreafunk Bluetooth-højtaler"], ["book", "Bøger og læsestof"], ["grid", "Brætspil"]] },
    { group: "Familie", items: [["bed", "Barneseng på anmodning (132 × 71 cm)"], ["bed", "Rejseseng"], ["baby", "Høj stol med seler og madbakke"], ["baby", "Puslebord"]] },
    { group: "Opvarmning og køling", items: [["flame", "Brændeovn"], ["thermo", "Centralvarme og strålevarme"], ["snowflake", "Aircondition"]] },
    { group: "Sikkerhed", items: [["alarm", "Røgalarm"], ["extinguisher", "Brandslukker"], ["firstaid", "Førstehjælpskasse"]] },
    { group: "Udendørs", items: [["sun", "Overdækket privat terrasse"], ["tree", "Stor naturgrund og have"], ["flame", "Grill, grilludstyr og udekøkken"], ["table", "Udendørsmøbler og udendørs spiseplads"]] },
    { group: "Parkering og ankomst", items: [["car", "Gratis parkering på stedet"], ["door", "Selvtjek-ind med nøgleboks"], ["door", "Egen indgang"], ["stairs", "Etplanshus — ingen trapper"], ["calx", "Længerevarende ophold (28+ dage) tilladt"]] },
    { group: "Ikke inkluderet", items: [["x", "Tørretumbler"], ["x", "Kuliltealarm"], ["x", "Udendørs overvågningskameraer"]] }
  ],
  amenitiesTop: [["utensils", "Køkken"], ["wifi", "Wi-fi — 150 Mbit/s"], ["flame", "Brændeovn"], ["washer", "Vaskemaskine"], ["sparkle", "Opvaskemaskine"], ["car", "Gratis parkering"], ["tv", "SmartTV"], ["sun", "Overdækket privat terrasse"], ["laptop", "Dedikeret arbejdsplads"], ["alarm", "Røgalarm"]],

  /* HAND-PICKED quotes (Brian chooses). 4–6 per house.
     date: "YYYY-MM" · context: trip type or home town · lang: original language.
     If lang is not "da", add translation: "…" (shown first, original one click away). */
  reviews: [
    { name: "Emma", date: null, context: null, lang: "da", text: "Ubetinget det bedst indrettede hus, vi endnu har besøgt i vores ferier." },
    { name: "Ulrik", date: null, context: null, lang: "da", text: "Tre virkelig dejlige dage. Der er kræset for det hele, detaljerne er gennemtænkte — vores varmeste anbefaling." },
    { name: "Bo", date: null, context: null, lang: "da", text: "Rigtig hyggelig bolig med en varm og indbydende atmosfære. Der var tænkt over de små detaljer, som gjorde opholdet ekstra behageligt." }
  ],

  map: { title: "Beliggenhed: Vorupør og Nationalpark Thy", bbox: "8.30%2C56.91%2C8.48%2C56.99" },
  /* Map pin: Sandtornvej 51, Vorupør (geocoded via OpenStreetMap Nominatim, 2026-10-25). */
  pin: [56.94126, 8.37741],
  mapIntro: "Vorupør i hjertet af Nationalpark Thy.",
  places: [["waves", "Vesterhavet", "ca. 1 km"], ["pin", "Vorupør Landingsplads", "ca. 2 km"], ["cart", "Indkøb", "800 m"], ["waves", "Cold Hawaii", "Kort køretur"]],

  hostLine: "Vi driver begge huse selv og svarer personligt — på dansk, engelsk eller tysk.",

  rules: [["clock", "Tjek ind efter kl. 16:00"], ["clock", "Tjek ud før kl. 12:00"], ["users", "Højst 5 gæster · 6 inkl. børn og spædbørn"], ["nopets", "Ingen kæledyr"], ["moon", "Ro mellem 23:00 og 07:00"], ["nopets", "Ingen fester · rygning forbudt"], ["sparkle", "I gør selv huset rent før afrejse"]],
  safety: [["alarm", "Røgalarm"], ["alert", "Ingen kuliltealarm angivet"], ["extinguisher", "Brandslukker og førstehjælp"], ["flame", "Brændeovn i opholdsrummet"]]
};

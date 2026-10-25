/* Tiny Oak House — listing content. Facts from 02 Mainframe/03_THY_OAK_HOUSES/01_Properties/tiny_oak_house.md
   (matched to the Airbnb listing 2026-10-19). */
window.LISTING = {
  id: "tiny",
  name: "Tiny Oak House",
  place: "Nationalpark Thy · 5 minutter til Cold Hawaii",
  kind: "Hele huset i Nationalpark Thy, Danmark",
  facts: ["4 gæster", "1 soveværelse + 2 hemse", "3 senge", "1 bad"],
  maxGuests: 4,
  guestNote: "Ikke egnet til babyer under 2 år (trapper til hemsene).",
  capAlt: { text: "Ocean Oak House har plads til 5.", href: "../ocean/" },
  rating: "4,95",
  reviewCount: 128,
  airbnb: "https://www.airbnb.dk/rooms/644138955267919633",

  /* Projection of the Mainframe photo registry: edit 02 Mainframe/03_THY_OAK_HOUSES/01_Properties/photos/,
     then run tools/project-photos.mjs. */
  photos: window.LISTING_PHOTOS.tiny,

  highlights: [
    { icon: "door", title: "Selvtjek-ind", text: "Tjek selv ind med nøgleboksen efter kl. 16." },
    { icon: "flame", title: "Bålsted under åben himmel", text: "Privat terrasse og have med bålsted." },
    { icon: "waves", title: "5 minutter til Cold Hawaii", text: "Stier til cykel og gåture starter ved døren." }
  ],

  notice: { icon: "stairs", title: "Trapper til hemsene", text: "Huset er ikke egnet til babyer under 2 år. Har I små børn med, så vær ekstra opmærksomme ved trapperne." },

  situationMap: {
    src: "../assets/tiny/situation-map.png",
    title: "Sådan ligger huset",
    alt: "Illustreret oversigtskort over Tiny Oak House mellem Vorupørvej og Faddersbøl Bro med have, bålsted og parkering",
    caption: "Huset ligger mellem Vorupørvej og Faddersbøl Bro. Kortet viser haven, bålstedet og den ene parkeringsplads."
  },

  intro: "Et lille, gennemtænkt hus til par og små familier, der vil bo tæt på naturen og havet.",
  description: [
    "Tiny Oak House er et moderne tiny house forklædt som en gammel hytte. Det ligger på Brian & Monas grund i en lille landsby — tæt nok på vejen til at hele Nationalpark Thy er inden for rækkevidde, langt nok væk til at man kun hører vinden.",
    "Indenfor er der opholdsrum med køkken og stue, soveværelse, badeværelse og to hemse. Detaljerne er gennemtænkte, materialerne lækre.",
    "Morgenen begynder med kaffe på terrassen — stempelkande, filterkaffe eller Nespresso. Eftermiddagen hører til ved havet eller i klitterne — der er fem minutter i bil til Cold Hawaiis bølger.",
    "Aftenen samles om bålpladsen under åben himmel. Fra midten af august til midten af september kan kronvildt i brunst høres fra terrassen."
  ],

  story: { title: "Bålsted, stjernehimmel og Cold Hawaii", image: "../assets/tiny/dusk.jpg", alt: "Tiny Oak House i blå time med varmt lys i vinduerne", quote: "En blanding af god smag, raffinement og funktionalitet." },

  sleep: [
    { title: "Soveværelse", beds: "1 dobbeltseng (160 cm)", photo: window.LISTING_PHOTOS.byId["tiny-07"].src },
    { title: "Det store loft", beds: "1 dobbeltseng (160 cm)", photo: window.LISTING_PHOTOS.byId["tiny-04"].src, note: "Adgang via trappe" },
    { title: "Hems over stuen", beds: "1 lille dobbeltseng (140 cm)", photo: window.LISTING_PHOTOS.byId["tiny-08"].src, note: "Adgang via trappe" }
  ],

  amenities: [
    { group: "Køkken og spisning", items: [["utensils", "Køkken"], ["flame", "Komfur"], ["oven", "Ovn fra Samsung og mikrobølgeovn"], ["fridge", "Køleskab, minikøleskab og fryser"], ["coffee", "Stempelkande, Nespresso og filterkaffe — kaffe er inkluderet"], ["utensils", "Elkedel og brødrister"], ["utensils", "Gryder, pander, service, bestik og vinglas"], ["sparkle", "Olie, salt og peber"], ["table", "Spisebord"]] },
    { group: "Badeværelse", items: [["bath", "Lækker bruseniche"], ["wind", "Hårtørrer"], ["droplet", "Änglamark shampoo, balsam og bodyshampoo"], ["sparkle", "Rengøringsprodukter"]] },
    { group: "Soveværelse og opbevaring", items: [["bed", "Sengetøj i bomuld fra Kronborg"], ["bed", "Ekstra dyner og puder"], ["moon", "Mørklægningsgardiner"], ["shirt", "Håndklæder, bøjler, skab og kommode"]] },
    { group: "Internet og arbejde", items: [["wifi", "Wi-fi — 150 Mbit/s"], ["plug", "Ethernet-forbindelse"], ["laptop", "Dedikeret arbejdsplads"]] },
    { group: "Underholdning", items: [["tv", "SmartTV"], ["music", "KreaFunk Bluetooth-højtaler"], ["book", "Bøger og læsestof"], ["grid", "Brætspil"]] },
    { group: "Opvarmning og køling", items: [["snowflake", "Aircondition"], ["thermo", "Varme"]] },
    { group: "Sikkerhed", items: [["alarm", "Røgalarm"], ["alarm", "Kuliltealarm"], ["extinguisher", "Brandslukker"], ["firstaid", "Førstehjælpskasse"]] },
    { group: "Udendørs", items: [["sun", "Privat terrasse og have"], ["flame", "Bålsted"], ["leaf", "Krydderurter i haven"], ["table", "Udendørsmøbler og udendørs spiseplads"], ["waves", "Adgang til strand i nærheden"]] },
    { group: "Parkering og ankomst", items: [["car", "Gratis parkering på stedet"], ["door", "Selvtjek-ind med nøgleboks"], ["door", "Egen indgang"], ["calx", "Længerevarende ophold (28+ dage) tilladt"]] },
    { group: "Ikke inkluderet", items: [["x", "Vaskemaskine"], ["x", "Tørretumbler"], ["x", "Udendørs overvågningskameraer"]] }
  ],
  amenitiesTop: [["utensils", "Køkken"], ["wifi", "Wi-fi — 150 Mbit/s"], ["laptop", "Dedikeret arbejdsplads"], ["car", "Gratis parkering på stedet"], ["tv", "SmartTV"], ["snowflake", "Aircondition"], ["flame", "Bålsted"], ["sun", "Privat terrasse og have"], ["coffee", "Stempelkande, Nespresso og filterkaffe"], ["alarm", "Røg- og kuliltealarm"]],

  /* HAND-PICKED quotes (Brian chooses). 4–6 per house.
     date: "YYYY-MM" · context: trip type or home town · lang: original language.
     If lang is not "da", add translation: "…" (shown first, original one click away). */
  /* Picked 2026-09-18 from the live listing. Texts as shown on airbnb.dk (Airbnb's Danish
     translation where the guest wrote in another language). rating = the guest's own stars. */
  reviews: [
    { name: "Roger", date: "2026-09", context: "Familie med to børn · 5 nætter", rating: 5, lang: "da", text: "Vi boede på Tiny Oak House i fem nætter med vores to børn (11 og 14), og det var vidunderligt smukt! Indkvarteringen er meget kærligt indrettet, superrent og meget hyggeligt. Du kan kun føle dig godt tilpas der. Vi var også glade for det meget veludstyrede køkken og lavede altid mad til os selv om aftenen. Der var virkelig alt, hvad du skulle bruge til det. Vi kunne rigtig godt lide, at det lå tæt på nationalparken. Man kunne endda høre hjortene brøle. Vi kan anbefale indkvarteringen uden forbehold og ville komme tilbage når som helst." },
    { name: "Anna Greta", date: "2026-09", context: null, rating: 5, lang: "da", text: "Mona og Brians minihus ser ud præcis som på billederne og er indrettet med god smag. Vi følte os straks hjemme. Det er utroligt hyggeligt. Vi havde det rigtig godt og ville gerne have været der længere!" },
    { name: "Kristine", date: "2026-08", context: null, rating: 4, lang: "da", text: "Det lille hus var meget hyggeligt og praktisk indrettet. Det var skinnende rent og veludstyret med alt, hvad du har brug for. Kommunikationen med værterne Brian og Mona var også meget behagelig og tydelig fra start til slut. Beliggenheden er et godt udgangspunkt for udflugter med kort afstand til den fantastiske Thy Nationalpark. Bemærk, at hytten ligger tæt på en større vej, så du skal forvente at høre trafikstøj i baggrunden. Det er godt at vide på forhånd for gæster, der leder efter absolut ro og fred." },
    { name: "Geertruida Wilhelmina", date: "2026-08", context: null, rating: 5, lang: "da", text: "Dejlig hytte med en stor have omkring. Fra værelset ovenpå har du udsigt over markerne på den anden side af vejen, hvor der ofte er hjorte. Brian (og Mona) reagerer meget hurtigt og kom straks for at hjælpe, da vi ikke kunne få døren til at lukke ordentligt. Tipsene om omgivelserne var også meget værdifulde." },
    { name: "Tonia", date: "2026-07", context: "Chur, Schweiz", rating: 5, lang: "da", text: "Vi havde et vidunderligt ophold. Tiny House er indrettet med kærlighed, nationalparken ligger lige uden for døren, og Mona og Brian er yderst venlige, hjælpsomme og let tilgængelige værter. Mange tak!" },
    { name: "Sandra", date: "2026-07", context: "4 nætter", rating: 5, lang: "da", text: "Vi har sådan nydt 4 overnatninger i Tiny Oak House, som fuldstændig levede op til vores forventninger og mere til. Det fineste lille hus, hvor der ikke var en finger at sætte på noget; rent, pænt og smagfuldt, og hvor det mærkes at værterne Brian og Mona har gjort sig umage for at skabe skønne rammer for deres gæster. Et af de bedste Airbnb, vi har besøgt, og som vi klart kan anbefale." }
  ],

  map: { title: "Beliggenhed: området ved Klitmøller og Nationalpark Thy", bbox: "8.40%2C56.95%2C8.75%2C57.08" },
  /* Brian's marked screenshot (2026-10-25): small house west of no. 17.
     Estimated from the marked position and OSM address point; not a surveyed coordinate. */
  pin: [56.93009, 8.44937],
  mapIntro: "Nationalpark Thy fra hoveddøren.",
  places: [["waves", "Cold Hawaii, Klitmøller", "5 min i bil"], ["cart", "Indkøb", "3 min"], ["tree", "Vandre- og cykelstier", "Fra døren"], ["star", "Mørk stjernehimmel", "Fra terrassen"]],

  hostLine: "Tiny Oak House ligger på vores egen grund. Vi svarer personligt — på dansk, engelsk eller tysk.",

  rules: [["clock", "Tjek ind efter kl. 16:00"], ["clock", "Tjek ud før kl. 12:00"], ["users", "Højst 4 gæster"], ["nopets", "Ingen kæledyr"], ["moon", "Ro mellem 23:00 og 07:00"], ["nopets", "Ingen fester · rygning forbudt"], ["sparkle", "I gør selv huset rent før afrejse"]],
  safety: [["car", "Huset ligger ved en vej — trafik kan høres"], ["stairs", "Trapper til hemsene · ikke egnet til babyer under 2 år"], ["alarm", "Røgalarm og kuliltealarm"], ["extinguisher", "Brandslukker og førstehjælpskasse"]]
};

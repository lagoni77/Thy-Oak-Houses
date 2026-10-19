/* Tiny Oak House — listing content. Facts from website/tiny (verify ratings before release). */
window.LISTING = {
  id: "tiny",
  name: "Tiny Oak House",
  place: "Nationalpark Thy · 5 minutter til Cold Hawaii",
  kind: "Hele huset i Nationalpark Thy, Danmark",
  facts: ["4 gæster", "1 soveværelse + hems", "3 senge", "1 bad"],
  maxGuests: 4,
  guestNote: "Ikke egnet til børn under 2 år (trapper til hemsen).",
  capAlt: { text: "Ocean Oak House har plads til 5.", href: "../ocean/" },
  rating: "4,96",
  reviewCount: 92,
  airbnb: "https://www.airbnb.dk/rooms/644138955267919633",

  photos: [
    { src: "../../assets/tiny/hero.jpg", alt: "Tiny Oak House i gyldent aftenlys med bålsted og træbeklædning" },
    { src: "../../assets/tiny/living.jpg", alt: "Stuen med sofa og store vinduesdøre mod haven" },
    { src: "../../assets/tiny/kitchen.jpg", alt: "Køkken og spisebord i det åbne opholdsrum" },
    { src: "../../assets/tiny/bedroom.jpg", alt: "Soveværelset med lille dobbeltseng" },
    { src: "../../assets/tiny/bath.jpg", alt: "Badeværelset med bruseniche" },
    { src: "../../assets/tiny/terrace.jpg", alt: "Den private terrasse" },
    { src: "../../assets/tiny/dusk.jpg", alt: "Huset i blå time med varmt lys i vinduerne" }
  ],

  highlights: [
    { icon: "door", title: "Selvtjek-ind", text: "Tjek selv ind med nøgleboksen efter kl. 16." },
    { icon: "flame", title: "Bålsted under åben himmel", text: "Privat terrasse og have med bålsted." },
    { icon: "waves", title: "5 minutter til Cold Hawaii", text: "Stier til cykel og gåture starter ved døren." }
  ],

  notice: { icon: "stairs", title: "Trapper til hemsen", text: "Huset er ikke egnet til babyer under 2 år eller gæster med begrænset mobilitet." },

  intro: "Et lille, gennemtænkt hus til par og små familier, der vil bo tæt på naturen og havet.",
  description: [
    "Tiny Oak House er et moderne tiny house forklædt som en gammel hytte. Det ligger på Brian & Monas grund i en lille landsby — tæt nok på vejen til at hele Nationalpark Thy er inden for rækkevidde, langt nok væk til at man kun hører vinden.",
    "Indenfor er der opholdsrum med køkken og stue, soveværelse, badeværelse og en hems. Detaljerne er gennemtænkte, materialerne lækre.",
    "Morgenen begynder med filterkaffe på terrassen. Eftermiddagen hører til ved havet eller i klitterne — der er fem minutter i bil til Cold Hawaiis bølger.",
    "Aftenen samles om bålpladsen under åben himmel. Fra midten af august til midten af september kan kronvildt i brunst høres fra terrassen."
  ],

  sleep: [
    { title: "Soveværelse", beds: "1 lille dobbeltseng", photo: "../../assets/tiny/bedroom.jpg" },
    { title: "Hems over stuen", beds: "1 dobbeltseng, 1 lille dobbeltseng", icon: "bed", note: "Adgang via trappe" }
  ],

  amenities: [
    { group: "Køkken og spisning", items: [["utensils", "Køkken"], ["flame", "Induktionskomfur (2 blus)"], ["oven", "Kombiovn"], ["fridge", "Køleskab og fryser"], ["coffee", "Filterkaffe og stempelkande"], ["utensils", "Elkedel og brødrister"], ["utensils", "Service, bestik og vinglas"], ["table", "Spisebord"]] },
    { group: "Badeværelse", items: [["bath", "Bruseniche"], ["wind", "Hårtørrer"], ["droplet", "Shampoo, balsam og bodyshampoo"], ["sparkle", "Rengøringsprodukter"]] },
    { group: "Soveværelse og vask", items: [["bed", "Bomuldssengetøj"], ["bed", "Ekstra dyner og puder"], ["moon", "Mørklægningsgardiner"], ["shirt", "Håndklæder, strygejern og bøjler"]] },
    { group: "Internet og arbejde", items: [["wifi", "Wi-fi — 150 Mbit/s"], ["laptop", "Dedikeret arbejdsplads"]] },
    { group: "Underholdning", items: [["tv", "SmartTV"], ["music", "Bluetooth-højtaler"], ["book", "Bøger og læsestof"]] },
    { group: "Familie", items: [["baby", "Barnestol"], ["baby", "Sengehest og puslebord"], ["bed", "Barneseng (weekendseng)"], ["plug", "Stikkontaktdæksler"]] },
    { group: "Opvarmning og køling", items: [["snowflake", "Aircondition"], ["thermo", "Opvarmning"]] },
    { group: "Sikkerhed", items: [["alarm", "Røgalarm"], ["alarm", "Kuliltealarm"], ["extinguisher", "Brandslukker"], ["firstaid", "Førstehjælpskasse"]] },
    { group: "Udendørs", items: [["sun", "Privat terrasse og have"], ["flame", "Bålsted"], ["leaf", "Krydderurtehave"], ["table", "Havemøbler og udendørs spiseplads"]] },
    { group: "Parkering og ankomst", items: [["car", "Gratis parkering på grunden"], ["door", "Selvtjek-ind med nøgleboks"]] }
  ],
  amenitiesTop: [["utensils", "Køkken"], ["wifi", "Wi-fi — 150 Mbit/s"], ["laptop", "Dedikeret arbejdsplads"], ["car", "Gratis parkering på grunden"], ["tv", "SmartTV"], ["snowflake", "Aircondition"], ["flame", "Bålsted"], ["sun", "Privat terrasse og have"], ["baby", "Barnestol"], ["alarm", "Røg- og kuliltealarm"]],

  reviews: [
    { name: "Gæst", meta: "via Airbnb", text: "Mona og Brians minihus er en sand perle. En blanding af god smag, raffinement og funktionalitet. Vi har lejet en masse boliger af denne type, men vi har sjældent oplevet denne form for kvalitet." }
  ],

  map: { title: "Omtrentlig beliggenhed: området ved Klitmøller og Nationalpark Thy", bbox: "8.40%2C56.95%2C8.75%2C57.08" },
  mapIntro: "Nationalpark Thy fra hoveddøren.",
  places: [["waves", "Cold Hawaii, Klitmøller", "5 min i bil"], ["cart", "Indkøb", "3 min"], ["tree", "Vandre- og cykelstier", "Fra døren"], ["star", "Mørk stjernehimmel", "Fra terrassen"]],

  hostLine: "Tiny Oak House ligger på vores egen grund. Vi svarer personligt — på dansk eller tysk.",

  rules: [["clock", "Tjek ind efter kl. 16:00"], ["clock", "Tjek ud før kl. 12:00"], ["users", "Højst 4 gæster"], ["nopets", "Ingen kæledyr"]],
  safety: [["stairs", "Trapper til hemsen"], ["alarm", "Røgalarm og kuliltealarm"], ["extinguisher", "Brandslukker og førstehjælpskasse"]]
};

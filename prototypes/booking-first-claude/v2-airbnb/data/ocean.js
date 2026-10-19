/* Ocean Oak House — listing content. Facts from website/ocean (verify ratings before release). */
window.LISTING = {
  id: "ocean",
  name: "Ocean Oak House",
  place: "Vorupør Klit · 1 km til Vesterhavet",
  kind: "Hele sommerhuset i Vorupør, Danmark",
  facts: ["5 gæster", "2 soveværelser", "3 senge", "1 bad"],
  maxGuests: 5,
  guestNote: "",
  capAlt: null,
  rating: "4,97",
  reviewCount: 33,
  airbnb: "https://www.airbnb.dk/rooms/1515234210652620750",

  photos: [
    { src: "../../assets/ocean/hero.jpg", alt: "Ocean Oak House under en dramatisk solnedgangshimmel" },
    { src: "../../assets/ocean/dining.jpg", alt: "Opholdsrummet med stort spisebord" },
    { src: "../../assets/ocean/kitchen.jpg", alt: "Køkkenet" },
    { src: "../../assets/ocean/bedroom.jpg", alt: "Soveværelse med dobbeltseng" },
    { src: "../../assets/ocean/bath.jpg", alt: "Badeværelset" },
    { src: "../../assets/ocean/day.jpg", alt: "Huset og naturgrunden i klart dagslys" }
  ],

  highlights: [
    { icon: "flame", title: "Brændeovn", text: "Hyggekrog ved brændeovnen til de kolde aftener." },
    { icon: "waves", title: "1 km til Vesterhavet", text: "Gå direkte fra huset til havet og Vorupør Landingsplads." },
    { icon: "door", title: "Selvtjek-ind", text: "Tjek selv ind med nøgleboksen efter kl. 16." }
  ],

  notice: { icon: "users", title: "Højst 5 gæster", text: "To soveværelser med 4 sovepladser. Barneseng og ekstra opredning kan stilles op efter behov." },

  intro: "Et moderne sommerhus til familier på op til fem — med brændeovn, stor privat naturgrund og havet en kilometers gang væk.",
  description: [
    "Ocean Oak House er et moderne sommerhus indrettet med en varm atmosfære og lækre detaljer. Det ligger på en sidevej i et roligt sommerhusområde med klithede hele vejen rundt.",
    "Indenfor er der to soveværelser, et stort opholdsrum med rummelig sofa, stort spisebord og hyggekrog ved brændeovnen.",
    "Morgenen starter med espresso og udsigt til klitterne — vinterbadeklubben mødes dagligt kl. 8:30 ved molen, hele året.",
    "Aftenen hører til ved brændeovnen, grillen på den overdækkede terrasse og en stjernehimmel uden bylys."
  ],

  sleep: [
    { title: "Soveværelse 1", beds: "1 dobbeltseng", photo: "../../assets/ocean/bedroom.jpg" },
    { title: "Soveværelse 2", beds: "2 enkeltsenge", icon: "bed" }
  ],

  amenities: [
    { group: "Køkken og spisning", items: [["utensils", "Køkken"], ["flame", "Gaskomfur og ovn"], ["sparkle", "Opvaskemaskine"], ["oven", "Mikrobølgeovn"], ["fridge", "Køleskab og fryser"], ["coffee", "Espressomaskine og filterkaffe"], ["utensils", "Elkedel og brødrister"], ["table", "Stort spisebord"]] },
    { group: "Badeværelse og vask", items: [["washer", "Vaskemaskine"], ["wind", "Hårtørrer"], ["droplet", "Shampoo og bodyshampoo"], ["sparkle", "Rengøringsprodukter"]] },
    { group: "Soveværelse", items: [["bed", "Bomuldssengetøj"], ["bed", "Ekstra dyner og puder"], ["moon", "Mørklægningsgardiner"], ["shirt", "Håndklæder og strygejern"]] },
    { group: "Internet og arbejde", items: [["wifi", "Wi-fi — 150 Mbit/s"], ["laptop", "Dedikeret arbejdsplads"]] },
    { group: "Underholdning", items: [["tv", "SmartTV"], ["music", "Bluetooth-højtaler"], ["book", "Bøger og læsestof"]] },
    { group: "Familie", items: [["baby", "Barnestol"], ["baby", "Sengehest, puslebord og puslepude"], ["bed", "Barneseng (weekendseng)"], ["plug", "Stikkontaktdæksler"]] },
    { group: "Opvarmning og køling", items: [["flame", "Brændeovn"], ["thermo", "Centralvarme og strålevarme"], ["snowflake", "Aircondition"]] },
    { group: "Sikkerhed", items: [["alarm", "Røgalarm"], ["extinguisher", "Brandslukker"], ["firstaid", "Førstehjælpskasse"]] },
    { group: "Udendørs", items: [["sun", "Overdækket privat terrasse"], ["tree", "Stor naturgrund og have"], ["flame", "Grill"], ["table", "Havemøbler og udendørs spiseplads"]] },
    { group: "Parkering og ankomst", items: [["car", "Gratis parkering på grund og vej"], ["door", "Selvtjek-ind med nøgleboks"]] }
  ],
  amenitiesTop: [["utensils", "Køkken"], ["wifi", "Wi-fi — 150 Mbit/s"], ["flame", "Brændeovn"], ["washer", "Vaskemaskine"], ["sparkle", "Opvaskemaskine"], ["car", "Gratis parkering"], ["tv", "SmartTV"], ["sun", "Overdækket privat terrasse"], ["laptop", "Dedikeret arbejdsplads"], ["alarm", "Røgalarm"]],

  reviews: [
    { name: "Emma", meta: "via Airbnb", text: "Ubetinget det bedst indrettede hus, vi endnu har besøgt i vores ferier." },
    { name: "Ulrik", meta: "via Airbnb", text: "Tre virkelig dejlige dage. Der er kræset for det hele, detaljerne er gennemtænkte — vores varmeste anbefaling." },
    { name: "Bo", meta: "via Airbnb", text: "Rigtig hyggelig bolig med en varm og indbydende atmosfære. Der var tænkt over de små detaljer, som gjorde opholdet ekstra behageligt." }
  ],

  map: { title: "Omtrentlig beliggenhed: Vorupør og Nationalpark Thy", bbox: "8.30%2C56.91%2C8.48%2C56.99" },
  mapIntro: "Vorupør i hjertet af Nationalpark Thy.",
  places: [["waves", "Vesterhavet", "ca. 1 km"], ["pin", "Vorupør Landingsplads", "ca. 2 km"], ["cart", "Indkøb", "800 m"], ["waves", "Cold Hawaii", "Kort køretur"]],

  hostLine: "Vi driver begge huse selv og svarer personligt — på dansk eller tysk.",

  rules: [["clock", "Tjek ind efter kl. 16:00"], ["clock", "Tjek ud før kl. 12:00"], ["users", "Højst 5 gæster"], ["nopets", "Ingen kæledyr · røgfrit indendørs"]],
  safety: [["alarm", "Røgalarm"], ["extinguisher", "Brandslukker og førstehjælp"], ["flame", "Brændeovn i opholdsrummet"]]
};

/*
 * Familietavle
 * Custom Lovelace-kort til Home Assistant. Ingen eksterne afhængigheder.
 * Placering: /config/www/familietavle/familietavle.js
 * Ressource:  /local/familietavle/familietavle.js?v=1   (JavaScript-modul)
 * Kort-type:  custom:familie-tavle
 */

const FT_VERSION = "1.91.0";

const FT_DEFAULTS = {
  title: "Familien",
  mode: "auto", // auto (følger sol), light, dark
  family_calendar: "calendar.familie",
  birthday_calendar: "calendar.fodselsdage",
  holiday_calendar: "calendar.helligdage_i_danmark",
  weather: "weather.forecast_hjem",
  message: "input_text.besked_til_alle",
  days_ahead: 30,
  refresh_minutes: 5,
  shopping: "todo.indkobsliste",
  wish_prefix: "Ønske",
  wish_decider: "de voksne",
  shopping_categories: [{"icon": "🥕", "name": "Grøntsager", "groups": [{"name": "Basis og smagsgivere", "items": ["Løg", "Rødløg", "Hvidløg", "Porrer", "Forårsløg", "Skalotteløg", "Bladselleri", "Ingefær", "Chili"]}, {"name": "Rodfrugter og knolde", "items": ["Kartofler", "Bagekartofler", "Nye kartofler", "Søde kartofler", "Gulerødder", "Knoldselleri", "Pastinak", "Persillerod", "Rødbeder", "Radiser", "Jordskokker"]}, {"name": "Kål", "items": ["Hvidkål", "Spidskål", "Rødkål", "Blomkål", "Broccoli", "Grønkål", "Rosenkål", "Kinakål"]}, {"name": "Salat- og frugtgrøntsager", "items": ["Tomater", "Cherrytomater", "Agurk", "Rød peberfrugt", "Gul peberfrugt", "Grøn peberfrugt", "Icebergsalat", "Hjertesalat", "Rucola", "Spinat", "Squash", "Aubergine", "Champignon", "Avocado", "Grønne ærter", "Majs", "Sukkerærter", "Bønner"]}, {"name": "Krydderurter", "items": ["Persille", "Purløg", "Dild", "Basilikum", "Koriander", "Mynte", "Timian", "Rosmarin"]}]}, {"icon": "🍎", "name": "Frugt", "groups": [{"name": "Hverdagsfrugt", "items": ["Bananer", "Æbler", "Pærer", "Appelsiner", "Clementiner", "Mandariner", "Vindruer", "Kiwi", "Citroner", "Lime"]}, {"name": "Bær", "items": ["Jordbær", "Hindbær", "Blåbær", "Brombær", "Solbær", "Ribs"]}, {"name": "Andet", "items": ["Melon", "Vandmelon", "Ananas", "Mango", "Granatæble", "Blommer", "Ferskner", "Nektariner", "Rosiner", "Dadler", "Tørret frugt"]}]}, {"icon": "🧀", "name": "Mejeri og æg", "groups": [{"name": "Mælk og fløde", "items": ["Sødmælk", "Letmælk", "Minimælk", "Skummetmælk", "Kærnemælk", "Piskefløde", "Madlavningsfløde", "Kaffefløde", "Havremælk"]}, {"name": "Syrnet", "items": ["Yoghurt", "Græsk yoghurt", "Skyr", "A38", "Ymer", "Creme fraiche 9%", "Creme fraiche 18%", "Hytteost"]}, {"name": "Smør og fedt", "items": ["Smør", "Smørbar", "Kærgården", "Margarine"]}, {"name": "Ost", "items": ["Skiveost", "Mellemlagret ost", "Revet ost", "Mozzarella", "Parmesan", "Feta", "Flødeost", "Smøreost", "Brie"]}, {"name": "Æg", "items": ["Æg", "Æg (stor bakke)"]}]}, {"icon": "🍞", "name": "Brød og morgenmad", "groups": [{"name": "Brød", "items": ["Rugbrød", "Franskbrød", "Toastbrød", "Boller", "Grovboller", "Pitabrød", "Wraps", "Tortillas", "Burgerboller", "Pølsebrød", "Knækbrød", "Kiks til ost"]}, {"name": "Morgenmad", "items": ["Havregryn", "Cornflakes", "Müsli", "Granola", "Ota", "Chiafrø", "Pålægschokolade"]}, {"name": "Kage og bagværk", "items": ["Kanelsnegle", "Rundstykker", "Tebirkes", "Kage"]}]}, {"icon": "🍓", "name": "Marmelade og gelé", "groups": [{"name": "Pålæg søde sager", "items": ["Jordbærmarmelade", "Hindbærmarmelade", "Abrikosmarmelade", "Solbærgelé", "Ribsgelé", "Appelsinmarmelade", "Nutella", "Honning", "Peanutbutter", "Pålægschokolade"]}]}, {"icon": "🥩", "name": "Kød, fisk og pålæg", "groups": [{"name": "Kød", "items": ["Hakket oksekød", "Hakket svinekød", "Hakket kylling", "Kyllingebryst", "Kyllingelår", "Hel kylling", "Flæskesteg", "Mørbrad", "Koteletter", "Medister", "Pølser", "Bacon", "Skinkestrimler", "Oksesteg"]}, {"name": "Fisk", "items": ["Laks", "Torsk", "Fiskefrikadeller", "Rejer", "Tun på dåse", "Makrel i tomat", "Sild", "Røget laks", "Rødspætte"]}, {"name": "Pålæg", "items": ["Leverpostej", "Rullepølse", "Skinke", "Hamburgerryg", "Spegepølse", "Salami", "Kyllingepålæg", "Hønsesalat", "Æggesalat", "Tunsalat", "Frikadeller"]}]}, {"icon": "🍝", "name": "Kolonial", "groups": [{"name": "Pasta, ris og korn", "items": ["Spaghetti", "Pasta", "Lasagneplader", "Ris", "Jasminris", "Basmatiris", "Couscous", "Bulgur", "Nudler"]}, {"name": "Bagning", "items": ["Hvedemel", "Rugmel", "Sukker", "Flormelis", "Brun farin", "Bagepulver", "Gær", "Vaniljesukker", "Kakao", "Chokolade til bagning"]}, {"name": "Dåser og glas", "items": ["Hakkede tomater", "Tomatpuré", "Kokosmælk", "Kidneybønner", "Kikærter", "Majs på dåse", "Rødbeder i glas", "Agurkesalat", "Syltede agurker"]}, {"name": "Andet", "items": ["Bouillon", "Olivenolie", "Rapsolie", "Eddike", "Kaffe", "Te", "Kakaopulver", "Nødder", "Mandler", "Paneret rasp"]}]}, {"icon": "🌶️", "name": "Krydderier", "groups": [{"name": "Krydderier", "items": ["Salt", "Peber", "Paprika", "Røget paprika", "Karry", "Spidskommen", "Gurkemeje", "Kanel", "Muskatnød", "Chiliflager", "Hvidløgspulver", "Laurbærblade", "Oregano", "Timian", "Basilikum", "Italiensk krydderi", "Taco-krydderi", "Grillkrydderi", "Kardemomme", "Nelliker"]}]}, {"icon": "🥫", "name": "Saucer og dressinger", "groups": [{"name": "Saucer", "items": ["Ketchup", "Remoulade", "Mayonnaise", "Sennep", "Grov sennep", "Bearnaise", "Brun sovs", "Pesto", "Tomatsauce", "Pastasauce", "Taco-sauce", "Sojasauce", "Sweet chili", "Sriracha", "BBQ-sauce", "Hvidløgsdressing", "Salatdressing", "Fiskesauce"]}]}, {"icon": "🧊", "name": "Frost", "groups": [{"name": "Frost", "items": ["Frosne ærter", "Frossen majs", "Wokgrøntsager", "Frossen spinat", "Pommes frites", "Kartoffelbåde", "Fiskefilet", "Fiskefrikadeller", "Pizza", "Frosne bær", "Frossen mango", "Is", "Flødeboller", "Kyllingenuggets", "Forårsruller", "Frossent brød"]}]}, {"icon": "☕", "name": "Drikke", "groups": [{"name": "Drikke", "items": ["Juice", "Æblejuice", "Appelsinjuice", "Saftevand", "Danskvand", "Sodavand", "Cola", "Kakaomælk", "Kildevand", "Øl", "Vin", "Kaffebønner", "Instant kaffe", "Te"]}]}, {"icon": "🍿", "name": "Snacks og slik", "groups": [{"name": "Snacks og slik", "items": ["Chips", "Popcorn", "Peanuts", "Nødder", "Slik", "Vingummi", "Lakrids", "Chokolade", "Chokoladebar", "Kiks", "Småkager", "Riskiks", "Frugtstænger", "Müslibarer", "Dip"]}]}, {"icon": "🧽", "name": "Rengøring og hjem", "groups": [{"name": "Køkken", "items": ["Opvasketabs", "Opvaskemiddel", "Afspændingsmiddel", "Maskinsalt", "Køkkenrulle", "Svampe", "Karklude", "Viskestykker", "Sølvpapir", "Bagepapir", "Husholdningsfilm", "Fryseposer", "Madpakkeposer"]}, {"name": "Vask", "items": ["Vaskemiddel", "Colorvask", "Skyllemiddel", "Pletfjerner"]}, {"name": "Rengøring", "items": ["Universalrengøring", "Badeværelsesrens", "Toiletrens", "Glasrens", "Brun sæbe", "Gulvsæbe", "Affaldsposer", "Støvsugerposer"]}]}, {"icon": "🧴", "name": "Personlig pleje", "groups": [{"name": "Personlig pleje", "items": ["Toiletpapir", "Tandpasta", "Tandbørster", "Tandtråd", "Shampoo", "Balsam", "Sæbe", "Håndsæbe", "Bodylotion", "Deodorant", "Barberblade", "Bind", "Tamponer", "Vatpinde", "Vatrondeller", "Plastre", "Solcreme", "Panodil", "Næsespray"]}]}, {"icon": "🛒", "name": "Andet", "groups": [{"name": "Andet", "items": ["Batterier", "Pærer", "Stearinlys", "Fyrfadslys", "Tændstikker", "Gaveindpapning", "Servietter", "Engangsservice", "Hundefoder", "Kattefoder", "Blomster", "Kuverter"]}]}],
  calendar_weeks: 6,
  energy: null, // Energi-side: { title, price, car: {...}, charger: {...} } – sættes i dashboardets YAML
  waste: null, // affald: { days_before: 2, types: [{ name, icon, color, dates: ["2027-01-06", ...] }] }
  chores: null, // opgaver fra Donetick: { all: "todo.all_tasks", people: { J: "todo.x_s_tasks" }, days_ahead: 7, title: "Opgaver i dag" }
  house: null, // Hjemmet-side: { title, sections: [{ title, tiles: [...] }] } – sættes i dashboardets YAML
  return_after_minutes: 3, // personside -> forside efter så mange minutter uden berøring (0 = aldrig)
  screensaver: null, // { minutes: 10 } – sort pauseskærm med ur og musik; slås til pr. skærm i skærm-menuen. night: { from: "00:00", to: "05:30", percent: 2 } dæmper den om natten
  people: [], // sættes i dashboardets YAML (holdes ude af den offentlige /local-fil)
  groups: [],
  presence: [], // fx [{ titles: ["Børn"], people: ["G","S"] }] – vises som status, ikke som aftale
  buttons: [
    { icon: "mdi:lightbulb-outline", label: "Lys", path: "/dashboard-familie/lys" },
    { icon: "mdi:basket-outline", label: "Indkøb", path: "/dashboard-familie/todo" },
  ],
};

const DAY_SHORT = ["Søn", "Man", "Tir", "Ons", "Tor", "Fre", "Lør"];
const DAY_LONG = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];
const MONTHS = ["januar", "februar", "marts", "april", "maj", "juni", "juli", "august", "september", "oktober", "november", "december"];
const MONTH_SHORT = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

// Dagens citat: skrevet til børn (selvtillid, vedholdenhed, venlighed). Skifter én gang i døgnet, samme på alle skærme.
// Dannebrog til fødselsdagsbanneret (37:28, korset forskudt mod stangen).
const FLAG = `<svg class="dkflag" viewBox="0 0 37 28" aria-hidden="true"><rect width="37" height="28" fill="#c8102e"/><rect x="12" width="4" height="28" fill="#fff"/><rect y="12" width="37" height="4" fill="#fff"/></svg>`;

const FACTS = [
  ["Krop og søvn", "Mens du sover, gemmer hjernen det, du har lært i løbet af dagen."],
  ["Dyr", "En blæksprutte har tre hjerter."],
  ["Rummet", "Solen er en stjerne. Den er bare meget tættere på os end de andre."],
  ["Krop og søvn", "Dit hjerte slår cirka 100.000 gange hver eneste dag."],
  ["Dyr", "En giraf har syv knogler i halsen. Det har du også."],
  ["Naturen", "Et lyn er varmere end overfladen på Solen."],
  ["Hjernen", "Når du øver dig på noget svært, laver hjernen nye forbindelser. Derfor bliver du bedre."],
  ["Dyr", "Pingviner kan ikke flyve, men de er rigtig gode til at svømme."],
  ["Rummet", "Lyset fra Solen er cirka 8 minutter om at nå ned til Jorden."],
  ["Krop og søvn", "En voksen har 206 knogler. En baby har flere, fordi nogle af dem vokser sammen senere."],
  ["Dyr", "En søstjerne har ingen hjerne."],
  ["Mad", "Popcorn popper, fordi der er en lille smule vand inde i kornet, som bliver til damp."],
  ["Rummet", "Månen lyser ikke selv. Den sender Solens lys tilbage til os."],
  ["Krop og søvn", "Du er en lille smule højere om morgenen end om aftenen."],
  ["Dyr", "Sommerfugle smager med fødderne."],
  ["Naturen", "Når du hører torden, kan du tælle sekunder. 3 sekunder betyder, at lynet er cirka 1 kilometer væk."],
  ["Hjernen", "Du kan ikke kilde dig selv, fordi hjernen ved, hvad der kommer."],
  ["Dyr", "Hajer har ingen knogler. Deres skelet er lavet af brusk, ligesom dine ører."],
  ["Rummet", "Jupiter er den største planet i vores solsystem."],
  ["Krop og søvn", "Huden er det største organ, du har."],
  ["Dyr", "En kolibri kan flyve baglæns."],
  ["Naturen", "En regnbue kommer, når sollys skinner gennem regndråber."],
  ["Danmark", "LEGO kommer fra Billund i Danmark."],
  ["Dyr", "Delfiner sover med den ene halvdel af hjernen ad gangen."],
  ["Rummet", "Der er ingen vind på Månen, så astronauternes fodspor kan blive der i rigtig mange år."],
  ["Krop og søvn", "Dine negle vokser hurtigere på hænderne end på fødderne."],
  ["Dyr", "Egern glemmer nogle gange, hvor de har gemt deres nødder. Så vokser der nye træer op."],
  ["Mad", "Jordbær har frøene uden på."],
  ["Hjernen", "Fejl er en del af at lære. Hjernen lærer ofte mest, når noget er svært."],
  ["Dyr", "Myrer kan løfte mange gange deres egen vægt."],
  ["Rummet", "Jorden drejer én gang rundt om sig selv på et døgn. Det er derfor, vi har nat og dag."],
  ["Naturen", "Alle snefnug har seks takker."],
  ["Krop og søvn", "Skolebørn har brug for 9 til 12 timers søvn hver nat."],
  ["Dyr", "Koalaer kan sove op til 20 timer i døgnet."],
  ["Naturen", "Bier laver honning af nektar fra blomster."],
  ["Rummet", "På Mars er jorden rød, fordi der er rust i den."],
  ["Dyr", "En snegl har tusindvis af bittesmå tænder."],
  ["Mad", "Kartoflen kommer oprindeligt fra Sydamerika."],
  ["Krop og søvn", "Din tunge kan smage sødt, surt, salt, bittert og umami."],
  ["Dyr", "Isbjørne har sort hud under den hvide pels."],
  ["Naturen", "Planter laver den ilt, som vi trækker vejret i."],
  ["Danmark", "Den lille havfrue i København er mere end 100 år gammel."],
  ["Dyr", "En ugle kan dreje hovedet næsten hele vejen rundt."],
  ["Rummet", "Det tager Jorden et helt år at komme én gang rundt om Solen."],
  ["Krop og søvn", "Du blinker over 10.000 gange om dagen uden at tænke over det."],
  ["Dyr", "En nyfødt kænguru er ikke større end en bønne."],
  ["Naturen", "Havet dækker mere end to tredjedele af Jorden."],
  ["Mad", "Honning kan holde sig i rigtig mange år, hvis låget er på."],
  ["Rummet", "Astronauter bliver lidt højere, når de er ude i rummet."],
  ["Dyr", "Elefanter kan ikke hoppe."],
  ["Danmark", "Danmark har mere end 400 øer, men der bor kun mennesker på omkring 70 af dem."],
  ["Naturen", "Nogle træer kan blive flere tusind år gamle."],
  ["Verden", "Lyd bevæger sig hurtigere i vand end i luft."],
  ["Dyr", "Blæksprutter kan skifte farve på et splitsekund."],
  ["Mad", "Mange af de første gulerødder var lilla eller gule, ikke orange."],
  ["Verden", "Verdens højeste bjerg hedder Mount Everest."],
  ["Danmark", "Dannebrog er et af verdens ældste flag."],
];
const QUOTES = [
  "Du behøver ikke være den bedste. Du skal bare være lidt bedre end i går.",
  "Det er okay ikke at kunne det endnu. \"Endnu\" er det vigtigste ord.",
  "Fejl er ikke det modsatte af at lære. Fejl er en del af at lære.",
  "Når noget er svært, er det fordi din hjerne vokser.",
  "Du bestemmer ikke altid, hvad der sker. Men du bestemmer, hvad du gør bagefter.",
  "Modig er ikke at være uden frygt. Modig er at gøre det alligevel.",
  "Ingen bliver god til noget første gang. Heller ikke dem, der ser seje ud nu.",
  "Snak pænt til dig selv. Du hører alt, hvad du siger.",
  "Det, du øver dig på, bliver du god til.",
  "En dårlig dag gør dig ikke til et dårligt menneske.",
  "Du kan ikke gøre alt i dag. Men du kan gøre én ting.",
  "Spørg, når du ikke forstår. Det er sådan, kloge mennesker bliver klogere.",
  "Små skridt hver dag bliver til lange ture.",
  "Det er dine handlinger, ikke dine tanker om dig selv, der viser, hvem du er.",
  "Hvis du falder, så rejs dig op. Det er det hele.",
  "Du er ikke dine karakterer. Du er den, der gør sig umage.",
  "Gør det svære først. Så bliver resten af dagen lettere.",
  "Du må gerne være stolt af noget, ingen andre lagde mærke til.",
  "At sige undskyld er ikke svagt. Det kræver mod.",
  "Det kan godt være, du ikke vinder. Men du kan altid give dit bedste.",
  "Hvordan du har det i dag, er ikke hvordan du har det for altid.",
  "Du kan godt. Måske bare ikke helt endnu.",
  "Glæden ved at have klaret noget svært varer længere end glæden ved at have sprunget over.",
  "Det er ikke pinligt at øve sig. Det er pinligt aldrig at prøve.",
  "Vær den ven, du selv gerne vil have.",
  "Når du hjælper andre, bliver du også selv stærkere.",
  "Det er okay at være træt. Hvil dig, og prøv igen.",
  "Din hjerne er som en muskel. Den bliver stærkere, jo mere du bruger den.",
  "Du skal ikke være perfekt for at være god nok.",
  "Et nej er ikke en katastrofe. Det er bare et nej.",
  "Prøv at se på problemet som en gåde, ikke en mur.",
  "Tro på, at du kan lære det. Så er du allerede halvvejs.",
  "Du har klaret svære dage før. Du kan klare denne her også.",
  "Det er ikke dem, der aldrig falder, der bliver gode. Det er dem, der rejser sig.",
  "Gør noget i dag, som du bliver glad for i morgen.",
  "Hvis det ikke lykkes, så prøv på en ny måde.",
  "Ord kan ikke tages tilbage. Vælg dem med omhu.",
  "Du er den eneste, der kan være dig. Det gør dig vigtig.",
  "Tålmodighed er også en superkraft.",
  "Det, der er svært i dag, er let om en måned, hvis du bliver ved.",
  "Du behøver ikke vente på at være modig. Gør det, og så kommer modet bagefter.",
  "Læg mærke til tre gode ting i dag. De er der altid.",
  "Det er ikke andres mening, der bestemmer, hvad du er værd.",
  "Sig \"jeg prøver\" i stedet for \"jeg kan ikke\".",
  "Når du er sur, så tæl til ti, før du siger noget.",
  "At gøre sig umage er altid det rigtige valg.",
  "Gode vaner er som små penge i en sparegris. De bliver til meget.",
  "Du lærer mere af det, der gik galt, end af det, der gik let.",
  "Du kan ikke styre vejret. Men du kan tage regntøj på.",
  "Det kræver mere mod at være ærlig end at lyve.",
  "Det er okay at have brug for hjælp. Alle har det nogle gange.",
  "Start, selvom du ikke ved, hvordan det ender.",
  "Hvis noget er vigtigt for dig, så finder du en måde.",
  "Du er stærkere, end du tror, og klogere, end du føler dig.",
  "Smil til en, der ser ensom ud. Det koster ingenting.",
  "Det er ikke for sent at gøre det godt igen.",
  "Du skal ikke kunne det hele. Du skal bare blive ved med at lære.",
  "Rod er bare ting, der venter på, at nogen tager sig af dem.",
  "Når du gør dit bedste, har du ikke tabt, uanset hvad.",
  "Lyt mere, end du taler. Så lærer du mest.",
  "Det er dig, der bestemmer, om du giver op.",
  "Hvis du vil have en god dag, så start med at gøre noget godt.",
  "Ingen kan gøre dig glad hele tiden. Men du kan selv gøre meget.",
  "Det svære er ofte bare noget, du ikke har prøvet nok gange.",
  "Øvelse gør ikke perfekt. Øvelse gør bedre.",
  "Du må gerne skifte mening, når du lærer noget nyt.",
  "Vær nysgerrig. Der er altid noget nyt at opdage.",
  "En god ven siger også fra, når noget er forkert.",
  "Hvis du ikke ved, hvad du skal gøre, så gør det næste rigtige lille skridt.",
  "Det er ikke farligt at kede sig. Det er tit dér, de gode idéer kommer.",
  "Du kan være uenig og stadig være venlig.",
  "Pas på din krop. Den er det eneste sted, du altid bor.",
  "At give op i dag betyder, at du skal starte forfra i morgen.",
  "Du er ikke for lille til at gøre en forskel.",
  "Hold det, du lover. Så stoler folk på dig.",
  "Når du føler dig usikker, så husk, hvad du allerede har lært.",
  "Det er dit eget ansvar at prøve. Det er ikke dit ansvar at være perfekt.",
  "Fokusér på det, du kan gøre noget ved.",
  "Vær lige så god ved dig selv, som du er ved din bedste ven.",
  "En fejl er bare en ny oplysning om, hvad du skal prøve næste gang.",
  "Det er sejt at gøre noget godt, når ingen ser det.",
  "Glæd dig over andres sejre. Der er nok til alle.",
  "Du vokser hver gang, du gør noget, du troede, du ikke kunne.",
  "Tag én ting ad gangen. Så bliver det overskueligt.",
  "Kroppen bliver glad af at bevæge sig. Hovedet bliver det også.",
  "Når du er bange for at fejle, så husk, at alle eksperter engang var begyndere.",
  "Du får ikke selvtillid af at vente. Du får den af at gøre.",
  "Gør dit værelse, din dag og dit hoved lidt mere ryddeligt.",
  "Hvis du ikke kan lide noget, så spørg dig selv: Hvad kan jeg gøre ved det?",
  "Du skal ikke kunne alt alene. Det er godt at være et hold.",
  "Det er okay at sige: \"Det ved jeg ikke, men jeg vil gerne lære det.\"",
  "Mod vokser, hver gang du bruger det.",
  "Du har lov til at være dig, også når andre er anderledes.",
  "Ét godt valg kan vende en hel dag.",
  "Sammen kan vi mere, end hver for sig.",
  "I dag er en ny chance. Brug den."
  ];

const WEATHER_ICON = {
  "clear-night": "mdi:weather-night",
  cloudy: "mdi:weather-cloudy",
  exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog",
  hail: "mdi:weather-hail",
  lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring",
  rainy: "mdi:weather-rainy",
  snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy",
  sunny: "mdi:weather-sunny",
  windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};
const WEATHER_TEXT = {
  "clear-night": "Klart",
  cloudy: "Overskyet",
  exceptional: "Usædvanligt vejr",
  fog: "Tåge",
  hail: "Hagl",
  lightning: "Torden",
  "lightning-rainy": "Torden og regn",
  partlycloudy: "Let skyet",
  pouring: "Skybrud",
  rainy: "Regn",
  snowy: "Sne",
  "snowy-rainy": "Slud",
  sunny: "Sol",
  windy: "Blæsende",
  "windy-variant": "Blæsende",
};

/* ---------- v1.81: vejret i himlen ----------
   Flade, stillestående former uden filtre. skyArt fylder sin beholder (132 x 112), skyStars en flade på w x h. */
const skyArt = (state, dark) => {
  const S = String(state || "");
  const wet = /rainy|pouring/.test(S), snow = /snowy|hail/.test(S), storm = /lightning/.test(S), fog = S === "fog", wind = /windy/.test(S);
  const cloudy = S === "cloudy" || wet || snow || storm;
  const known = cloudy || fog || wind || ["partlycloudy", "sunny", "clear-night"].includes(S);
  if (!known) return "";
  const c1 = dark ? "#8493a8" : "#fff", c2 = dark ? "#5b6a80" : "#dfe8ef", ink = dark ? "#9cc4ea" : "#3f7cb0";
  const orb = (x, y, k) => dark ? `<path transform="translate(${x} ${y}) scale(${k})" d="M-6-22A23 23 0 1 0 19 13 19 19 0 0 1-6-22z" fill="#e6ebf3"/>` : `<circle cx="${x}" cy="${y}" r="${26 * k}" fill="#f4c766"/>`;
  const cloud = (x, y, k, f) => `<path transform="translate(${x} ${y}) scale(${k})" fill="${f}" d="M16 46a16 16 0 0 1-2-31.9A20 20 0 0 1 51 9a15 15 0 0 1 23 9 14 14 0 0 1 2 28z"/>`;
  const drops = (n) => Array.from({ length: n }, (_, i) => `<path d="M${40 + i * (60 / (n - 1))} ${80 + (i % 2) * 8}l-4 12" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`).join("");
  const flakes = [[42, 84], [62, 94], [80, 84], [100, 94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${c1}"/>`).join("");
  let g = "";
  if (S === "sunny" || S === "clear-night") g = orb(78, 54, 1.15);
  else if (S === "partlycloudy" || wind) g = (dark ? orb(92, wind ? 28 : 32, .95) : orb(82, wind ? 32 : 38, 1)) + cloud(18, wind ? 36 : 44, 1.08, c1);
  else if (fog) g = orb(78, 40, .9) + [[24, 56, 92], [36, 70, 88], [18, 84, 84]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="8" rx="4" fill="${c1}"/>`).join("");
  else g = cloud(50, 12, .8, c2) + cloud(20, 26, 1.08, c1);
  if (wind) g += `<path d="M36 101h76M10 109h66" stroke="${c1}" stroke-width="4" stroke-linecap="round"/>`;
  if (snow && wet) g += drops(3) + `<circle cx="55" cy="96" r="3.5" fill="${c1}"/><circle cx="85" cy="96" r="3.5" fill="${c1}"/>`;
  else if (snow) g += flakes;
  else if (wet) g += drops(S === "pouring" ? 6 : 4);
  if (storm) g += `<path d="M70 68L54 90h12l-6 18 20-26H68l8-14z" fill="#f0b93f"/>`;
  return `<svg class="skyart" viewBox="0 0 132 112" aria-hidden="true">${g}</svg>`;
};
const SKY_STARS = [[.44, .06], [.53, .16], [.67, .06], [.6, .25], [.71, .32], [.9, .27], [.56, .42], [.95, .43], [.8, .35], [.5, .58], [.62, .69], [.96, .66]];
const skyStars = (w, h) => `<svg class="skystars" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${SKY_STARS.map(([x, y], i) => `<circle cx="${Math.round(x * w)}" cy="${Math.round(y * h)}" r="${i % 3 ? 1.6 : 1}" fill="#fff" fill-opacity=".65"/>`).join("")}</svg>`;

/* ---------- hjælpefunktioner ---------- */

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const pad = (n) => String(n).padStart(2, "0");
const hm = (d) => `${pad(d.getHours())}.${pad(d.getMinutes())}`;
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

function isoWeek(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t - y0) / 86400000 + 1) / 7);
}

function parseWhen(w) {
  if (!w) return null;
  if (typeof w === "string") w = w.length <= 10 ? { date: w } : { dateTime: w };
  if (w.dateTime) return { d: new Date(w.dateTime), allDay: false };
  const [y, m, d] = w.date.split("-").map(Number);
  return { d: new Date(y, m - 1, d), allDay: true };
}

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

/* ---------- kortet ---------- */

/* ---------- v1.86: robotkort. Robottens eget kort lagt oven på en tegnet plantegning ----------
   Home Assistant leverer kun Roborocks kort som et færdigt billede. Farverne i det er faste (vacuum-map-parser), så rum,
   rute og robot kan læses ud igen: 1 kortfelt = 5 cm = 4 billedpunkter. Kortets hjørne flytter sig, når robotten opdager
   nyt gulv, og derfor findes placeringen på ny for hvert billede ved at lægge rummene oven på plantegningens rum. */
const RM_ROOM = "f0b27a 85c1e9 d98880 3498db cd6155 f39c12 58d68d f5b041 fcd451 48c9b0 5499c7 85c1e9 f5b041 52be80 48c9b0 a569bd f0b27a 85c1e9 d98880 3498db cd6155 f39c12 58d68d f5b041 fcd451 48c9b0 5499c7 85c1e9 f5b041 52be80 48c9b0".split(" ").map((x) => parseInt(x, 16));
const RM_PATH = 0x93c2ee, RM_PX = 4, RM_M = 0.05 / RM_PX, RM_K = 150; // RM_K = billedpunkter pr. meter på tavlens lærred

function rmInside(poly, x, y) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[i], [bx, by] = poly[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) c = !c;
  }
  return c;
}

// d = billedets punkter (RGBA). rooms = plantegningens rum med robottens rumnummer. Giver rumfelter, rute og robot i billedpunkter.
function rmRead(d, w, h, rooms) {
  const byCol = new Map();
  rooms.forEach((r, i) => { const c = RM_ROOM[r.id - 1]; if (c !== undefined) byCol.set(c, [...(byCol.get(c) || []), i]); });
  const at = (x, y) => { const i = (y * w + x) * 4; return (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; };
  const cells = [], path = [], white = [];
  for (let y = 1; y < h; y += RM_PX) for (let x = 1; x < w; x += RM_PX) { const r = byCol.get(at(x, y)); if (r) cells.push([x + 1, y + 1, r]); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = at(x, y); if (c === RM_PATH) path.push(x, y); else if (c === 0xffffff) white.push([x, y]); }
  let robot = null;
  if (white.length > 200) {
    const med = (k) => white.map((p) => p[k]).sort((a, b) => a - b)[white.length >> 1], mx = med(0), my = med(1);
    const near = white.filter((p) => Math.hypot(p[0] - mx, p[1] - my) < 30), lo = (k) => Math.min(...near.map((p) => p[k])), hi = (k) => Math.max(...near.map((p) => p[k]));
    robot = { x: (lo(0) + hi(0) + 1) / 2, y: (lo(1) + hi(1) + 1) / 2, a: null };
    let sx = 0, sy = 0, n = 0; // den grå knap sidder forrest på robotten
    for (let y = Math.max(0, Math.round(robot.y) - 20); y < Math.min(h, robot.y + 20); y++) for (let x = Math.max(0, Math.round(robot.x) - 20); x < Math.min(w, robot.x + 20); x++) if (at(x, y) === 0x7f7f7f) { sx += x + 0.5; sy += y + 0.5; n++; }
    if (n > 4) robot.a = Math.atan2(sy / n - robot.y, sx / n - robot.x);
  }
  return { cells, path: rmThin(path, w, h), robot };
}

// Finder drejning og flytning, så robottens rum rammer plantegningens. Giver [cos, sin, tx, ty, andel der passer].
function rmFit(cells, plan) {
  const G = 0.1, [W, L] = plan.size, nx = Math.ceil(W / G), ny = Math.ceil(L / G), grid = new Int8Array(nx * ny).fill(-1);
  plan.rooms.forEach((r, i) => { for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) if (rmInside(r.poly, (x + 0.5) * G, (y + 0.5) * G)) grid[y * nx + x] = i; });
  const mid = plan.rooms.map((_, i) => { let sx = 0, sy = 0, n = 0; for (let k = 0; k < grid.length; k++) if (grid[k] === i) { sx += ((k % nx) + 0.5) * G; sy += (Math.floor(k / nx) + 0.5) * G; n++; } return n ? [sx / n, sy / n] : null; });
  const step = Math.max(1, Math.floor(cells.length / 2500)), pts = cells.filter((_, i) => i % step === 0).map(([x, y, r]) => [x * RM_M, y * RM_M, r]);
  if (pts.length < 200) return null;
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const score = (a, tx, ty) => {
    const c = Math.cos(a), s = Math.sin(a);
    let n = 0;
    for (const [x, y, r] of pts) {
      const px = Math.floor((c * (x - cx) - s * (y - cy) + tx) / G), py = Math.floor((s * (x - cx) + c * (y - cy) + ty) / G);
      if (px >= 0 && py >= 0 && px < nx && py < ny && r.includes(grid[py * nx + px])) n++;
    }
    return n / pts.length;
  };
  let best = null;
  for (let k = 0; k < 4; k++) {
    const a0 = (k * Math.PI) / 2, c = Math.cos(a0), s = Math.sin(a0), dx = [], dy = [];
    mid.forEach((m, i) => {
      const own = m && pts.filter((p) => p[2].length === 1 && p[2][0] === i);
      if (!own || own.length < 15) return;
      const x = own.reduce((q, p) => q + p[0], 0) / own.length - cx, y = own.reduce((q, p) => q + p[1], 0) / own.length - cy;
      dx.push(m[0] - (c * x - s * y)); dy.push(m[1] - (s * x + c * y));
    });
    if (!dx.length) return null;
    const med = (v) => v.sort((p, q) => p - q)[v.length >> 1];
    let cur = [a0, med(dx), med(dy)], sc = score(...cur);
    for (let st = 0.4; st >= 0.024; st /= 2) {
      const da = (st * 5 * Math.PI) / 180; // 2 grader ned til 0,1
      for (let go = true, n = 0; go && n < 12; n++) {
        go = false;
        for (const [p, q, r] of [[0, st, 0], [0, -st, 0], [0, 0, st], [0, 0, -st], [da, 0, 0], [-da, 0, 0]]) {
          const t = [cur[0] + p, cur[1] + q, cur[2] + r], v = score(...t);
          if (v > sc + 1e-9) { cur = t; sc = v; go = true; }
        }
      }
    }
    if (!best || sc > best[1]) best = [cur, sc];
  }
  const [[a, tx, ty], q] = best, c = Math.cos(a), s = Math.sin(a);
  return { a, c, s, tx: tx - c * cx + s * cy, ty: ty - s * cx - c * cy, q };
}

// Ruten på kortet er 5 cm bred, og hvor robotten kører tæt eller på kryds og tværs, flyder den sammen. Her slibes den ned til midten
// (Zhang-Suen) og samles til streger [[x, y], ...], så hver tur kan ses for sig.
function rmThin(path, w, h) {
  const b = new Uint8Array(w * h);
  let on = [];
  for (let i = 0; i < path.length; i += 2) { const x = path[i], y = path[i + 1]; if (x > 0 && y > 0 && x < w - 1 && y < h - 1) { b[y * w + x] = 1; on.push(y * w + x); } }
  const N = [-w, -w + 1, 1, w + 1, w, w - 1, -1, -w - 1];
  for (let go = true, k = 0; go && k < 12; k++) {
    go = false;
    for (const s of [0, 1]) {
      const off = on.filter((i) => {
        let n = 0, t = 0;
        for (let j = 0; j < 8; j++) { const v = b[i + N[j]]; n += v; if (!v && b[i + N[(j + 1) & 7]]) t++; }
        if (t !== 1 || n < 2 || n > 6) return false;
        const u = b[i - w], e = b[i + 1], d = b[i + w], l = b[i - 1];
        return s ? !(u && e && l) && !(u && d && l) : !(u && e && d) && !(e && d && l);
      });
      for (const i of off) b[i] = 0;
      if (off.length) { go = true; on = on.filter((i) => b[i]); }
    }
  }
  // Midterlinjen følges fra kryds til kryds, føres lige igennem krydsene og rettes ud, så streger bliver til streger og ikke til takker.
  const near = (i) => { const o = [-w, 1, w, -1].filter((k) => b[i + k]), d = [[-w, 1], [1, w], [w, -1], [-1, -w]].filter(([p, q]) => b[i + p + q] && !b[i + p] && !b[i + q]).map(([p, q]) => p + q); return [...o, ...d].map((k) => i + k); };
  const nb = new Map(on.map((i) => [i, near(i)])), P = (i) => [i % w, Math.floor(i / w)], far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const edges = [], seen = new Set(), walk = (a, n) => {
    const e = [a];
    for (let p = a, c = n; ;) { e.push(c); seen.add(p + "," + c); seen.add(c + "," + p); const v = nb.get(c); if (v.length !== 2 || c === a) break; const x = v[0] === p ? v[1] : v[0]; p = c; c = x; }
    edges.push(e);
  };
  for (const a of on) if (nb.get(a).length !== 2) for (const n of nb.get(a)) if (!seen.has(a + "," + n)) walk(a, n);
  for (const a of on) if (nb.get(a).length === 2 && !seen.has(a + "," + nb.get(a)[0])) walk(a, nb.get(a)[0]); // lukkede ringe
  // kryds, der ligger klods op ad hinanden, er ét kryds
  const up = new Map(), top = (i) => { while (up.has(i)) i = up.get(i); return i; }, SMALL = 5;
  const keep = edges.filter((e) => {
    const a = e[0], z = e[e.length - 1];
    if (e.length > SMALL) return true;
    if (nb.get(a).length > 2 && nb.get(z).length > 2) { const p = top(a), q = top(z); if (p !== q) up.set(p, q); return false; }
    return nb.get(a).length === 1 && nb.get(z).length === 1; // korte stumper ud fra en streg er støj
  });
  const ends = new Map(), lines = keep.map((e) => e.map(P));
  keep.forEach((e, k) => [0, 1].forEach((s) => {
    const n = top(s ? e[e.length - 1] : e[0]), l = lines[k], at = (d) => l[s ? Math.max(0, l.length - 1 - d) : Math.min(l.length - 1, d)], [p, q] = [at(2), at(11)], r = far(p, q) || 1;
    ends.set(n, [...(ends.get(n) || []), { k, s, p, d: [(q[0] - p[0]) / r, (q[1] - p[1]) / r] }]);
  }));
  const mid = new Map(); // en streg, der stopper ved et kryds, føres helt ind til midten af krydset, så der ikke står et hul
  for (const v of ends.values()) if (v.length > 1) { const q = v.map((o) => lines[o.k][o.s ? lines[o.k].length - 1 : 0]), c = [0, 1].map((i) => q.reduce((t, z) => t + z[i], 0) / q.length); for (const o of v) mid.set(o.k * 2 + o.s, c); }
  const link = new Map(); // ende -> den ende, stregen fortsætter i
  for (const v of ends.values()) {
    const c = [];
    for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) { const t = v[i].d[0] * v[j].d[0] + v[i].d[1] * v[j].d[1]; const o = Math.abs(v[i].d[0] * (v[j].p[1] - v[i].p[1]) - v[i].d[1] * (v[j].p[0] - v[i].p[0])); if (v.length === 2 ? t < 0.5 : t < -0.8 && o < 3.5) c.push([t + o * 0.2, v[i], v[j]]); } // o: hvor meget stregen skulle springe til siden
    for (const [, p, q] of c.sort((x, y) => x[0] - y[0])) { const a = p.k * 2 + p.s, z = q.k * 2 + q.s; if (!link.has(a) && !link.has(z)) { link.set(a, z); link.set(z, a); } }
  }
  const simple = (l, tol) => { // Douglas-Peucker
    const ok = new Uint8Array(l.length), st = [[0, l.length - 1]];
    ok[0] = ok[l.length - 1] = 1;
    while (st.length) {
      const [a, z] = st.pop(), [ax, ay] = l[a], dx = l[z][0] - ax, dy = l[z][1] - ay, r = Math.hypot(dx, dy);
      let m = tol, k = 0;
      for (let i = a + 1; i < z; i++) { const d = r ? Math.abs(dy * (l[i][0] - ax) - dx * (l[i][1] - ay)) / r : far(l[i], l[a]); if (d > m) { m = d; k = i; } }
      if (k) { ok[k] = 1; st.push([a, k], [k, z]); }
    }
    return l.filter((_, i) => ok[i]);
  };
  const out = [], used = new Set();
  const chain = (k, s) => { // s = den ende, der begyndes i
    const l = [];
    if (!used.has(k) && !link.has(k * 2 + s) && mid.has(k * 2 + s)) l.push(mid.get(k * 2 + s));
    for (let e = k * 2 + s; ;) {
      const n = e >> 1;
      if (used.has(n)) break;
      used.add(n);
      const v = e & 1 ? [...lines[n]].reverse() : lines[n], z = e ^ 1;
      // punkterne tæt på et kryds er trukket skæve af den anden streg og springes over
      l.push(...v.slice(link.has(e) && l.length ? 3 : 0, link.has(z) ? -3 : undefined));
      if (!link.has(z)) { if (mid.has(z)) l.push(mid.get(z)); break; }
      e = link.get(z);
    }
    if (l.length > 8) out.push(simple(l, 1.3));
  };
  keep.forEach((_, k) => { for (const s of [0, 1]) if (!link.has(k * 2 + s)) chain(k, s); });
  keep.forEach((_, k) => chain(k, 0));
  return out;
}

function rmPlanSvg(plan, big) {
  const [W, L] = plan.size, n = (v) => +(+v).toFixed(3), P = (p) => p.map((q) => q.map(n).join(",")).join(" "), rad = (a) => (a * Math.PI) / 180;
  const rect = (cls, [x0, y0, x1, y1]) => `<rect class="${cls}" x="${n(x0)}" y="${n(y0)}" width="${n(x1 - x0)}" height="${n(y1 - y0)}"/>`;
  const item = (i) => { const k = "m-" + String(i[1]).replace(/[^a-z0-9]/gi, ""), v = i.slice(2).map(n); return i[0] === "r" ? `<rect class="${k}" x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" rx="${v[4] || 0}"/>` : i[0] === "c" ? `<circle class="${k}" cx="${v[0]}" cy="${v[1]}" r="${v[2]}"/>` : `<line class="${k}" x1="${v[0]}" y1="${v[1]}" x2="${v[2]}" y2="${v[3]}"/>`; };
  const door = ([x, y, r, a, b]) => { const p = (d) => `${n(x + r * Math.cos(rad(d)))} ${n(y + r * Math.sin(rad(d)))}`; return `<path class="rmdoor" d="M${n(x)} ${n(y)}L${p(b)}A${r} ${r} 0 0 ${b > a ? 0 : 1} ${p(a)}"/>`; };
  return `<div class="rmin" style="--b:${n((W / L) * 100)}%;--h:${n((L / W) * 100)}%"><svg class="rmbase" viewBox="0 0 ${W} ${L}" aria-hidden="true">
    ${plan.floor ? rect("rmfloor", plan.floor) : ""}${plan.rooms.map((r) => `<polygon class="rmfloor" points="${P(r.poly)}"/>`).join("")}${(plan.wet || []).map((r) => rect("rmwet", r)).join("")}
    ${(plan.items || []).map(item).join("")}</svg>
    <canvas class="rmroute" width="${Math.round(W * RM_K)}" height="${Math.round(L * RM_K)}" aria-hidden="true"></canvas>
    <svg class="rmbase" viewBox="0 0 ${W} ${L}" aria-hidden="true">${(plan.doors || []).map(door).join("")}<path class="rmwall" d="${(plan.walls || []).map(([x0, y0, x1, y1]) => `M${n(x0)} ${n(y0)}H${n(x1)}V${n(y1)}H${n(x0)}Z`).join("")}"/>${(plan.windows || []).map((r) => rect("rmwin", r)).join("")}</svg>
    <svg class="rmtop" viewBox="0 0 ${W} ${L}" role="group" aria-label="Plantegning">
    ${plan.rooms.map((r, i) => `<polygon class="rmroom" data-rmroom="${i}" points="${P(r.poly)}" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(r.label || r.name)}"/>`).join("")}
    ${plan.rooms.map((r, i) => `<text class="rmname" data-rmname="${i}" x="${n(r.at[0])}" y="${n(r.at[1])}" font-size="${big ? 0.33 : 0.25}">${esc(r.label || r.name)}</text>`).join("")}
    <g class="rmbot" hidden><circle class="rmhalo" r=".42"/><circle class="rmbody" r=".21"/><path class="rmnose" d="M.05 -.07L.13 0L.05 .07"/></g></svg></div>`;
}

class Familietavle extends HTMLElement {
  setConfig(config) {
    this._config = { ...FT_DEFAULTS, ...(config || {}) };
    this._config.people = (config && config.people) || FT_DEFAULTS.people;
    this._prefixMap = new Map();
    for (const p of this._config.people) for (const x of p.prefixes || []) this._prefixMap.set(x.toLowerCase(), [p.key]);
    for (const g of this._config.groups || []) for (const x of g.prefixes || []) this._prefixMap.set(x.toLowerCase(), g.people);
    this._events = this._events || [];
        if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    // v1.53: genindlæs siden, når en ny version af kortet er installeret (update.familietavle skifter installed_version).
    if (this._config.auto_reload !== false) {
      const up = hass.states[this._config.update_entity || "update.familietavle"];
      const iv = up && up.attributes.installed_version;
      if (iv) {
        if (this._ftIv == null) this._ftIv = iv;
        else if (iv !== this._ftIv && !this._ftReload) {
          this._ftReload = setTimeout(() => location.reload(), 8000);
        }
      }
    }
    this._mVolTrack();
    this._muteTrack();
    const c = this._config;
    const watch = [c.message, c.weather, "sun.sun", ...(this._page === "house" ? this._houseEntities() : []), ...this._h3Entities(), ...this._rmEntities(), ...this._energyEntities(), ...this._musicEntities(), ...this._ciEntities(), ...this._chLists(), ...(this._fon() ? this._fonEntities() : [])];
    const sig = watch.map((e) => {
      const s = hass.states[e];
      return s ? s.state + "|" + s.last_updated : "";
    }).join("#") + (this._fon() ? "#" + hass.connected + this._fonBar() + (this._fmOpen ? this._fonSheet() : "") : "");
    if (first) {
      this._initialPage();
      this._load();
      this._subscribeWeather();
      this._subscribeShopping();
    }
    this._subscribeChores();
    if (sig !== this._sig && !this._mDrag) {
      this._sig = sig;
      this._render();
    }
    this._saverDraw();
  }

  connectedCallback() {
    this._clock = setInterval(() => this._tick(), 15000);
    this._sec = setInterval(() => this._secTick(), 1000);
    const ms = (this._config?.refresh_minutes || 5) * 60000;
    this._refresh = setInterval(() => this._load(), ms);
    if (this._hass && !this._unsubWeather) this._subscribeWeather();
    if (this._hass && !this._unsubShop) this._subscribeShopping();
    this._saverBind();
    // Telefonen har ligget i lommen: hent nye aftaler, og begynd på forsiden efter en halv time (men ikke midt i indkøb).
    this._visFn = () => {
      if (document.hidden) return void (this._hidAt = Date.now());
      const away = Date.now() - (this._hidAt || Date.now());
      if (!this._hass || !this._fon()) return;
      this._fsFlush();
      if (away > 120000) this._load();
      if (away > 1800000 && this._page && this._page !== "shop") this._openPage(null);
      else this._fonTick(new Date());
    };
    document.addEventListener("visibilitychange", this._visFn);
  }

  disconnectedCallback() {
    clearTimeout(this._h3Tm);
    this._h3Sig = null;
    this._h3Close(true);
    this._kbHide();
    this._mWatchOff();
    clearTimeout(this._lyT);
    this._saverUnbind();
    document.removeEventListener("visibilitychange", this._visFn);
    clearInterval(this._clock);
    clearInterval(this._sec);
    clearInterval(this._refresh);
    if (this._unsubWeather) {
      this._unsubWeather.then((u) => u && u()).catch(() => {});
      this._unsubWeather = null;
    }
    if (this._unsubShop) {
      this._unsubShop.then((u) => u && u()).catch(() => {});
      this._unsubShop = null;
    }
    if (this._unsubHourly) {
      this._unsubHourly.then((u) => u && u()).catch(() => {});
      this._unsubHourly = null;
    }
    for (const u of Object.values(this._chUnsub || {})) u.then((f) => f && f()).catch(() => {});
    this._chUnsub = {};
  }

  getCardSize() {
    return 12;
  }

  static getStubConfig() {
    return { title: "Familien" };
  }

  /* ---------- data ---------- */

  async _fetch(entity, start, end) {
    if (!entity || !this._hass.states[entity]) return [];
    try {
      const url = `calendars/${entity}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
      return (await this._hass.callApi("GET", url)) || [];
    } catch (e) {
      console.warn("Familietavle: kunne ikke hente", entity, e);
      return [];
    }
  }

  _classify(raw, source) {
    const s = parseWhen(raw.start);
    const e = parseWhen(raw.end) || s;
    if (!s) return null;
    let title = (raw.summary || "").trim();
    let people = [];
    let kind = "event";
    const c = this._config;

    if (source === c.birthday_calendar) kind = "birthday";
    else if (source === c.holiday_calendar) kind = "holiday";
    else if ((c.presence || []).some((pr) => (pr.titles || []).some((t) => t.toLowerCase() === title.toLowerCase()))) {
      const pr = c.presence.find((x) => x.titles.some((t) => t.toLowerCase() === title.toLowerCase()));
      kind = "presence";
      people = [...(pr.people || [])];
    } else {
      const own = c.people.find((p) => p.calendar === source);
      if (own) people = [own.key];
      const m = title.match(/^\s*([\p{L}]+)\s*[:\-–—]?\s*(.*)$/u);
      if (m && this._prefixMap.has(m[1].toLowerCase())) {
        const who = this._prefixMap.get(m[1].toLowerCase());
        people = [...new Set([...people, ...who])];
        if (m[2]) title = cap(m[2].trim());
      }
    }
    const w = c.work && c.work.people;
    // Vagter uden præfiks (fx "Dagvagt 6:45-19") tilhører den eneste person, hvis mønster passer.
    if (kind === "event" && w && !people.length) {
      const lt = title.toLowerCase();
      const hits = Object.keys(w).filter((k) => w[k] && w[k].claim !== false && (w[k].match || ["vagt"]).some((m) => lt.includes(String(m).toLowerCase())));
      if (hits.length === 1) people = hits;
    }
    if (kind === "event" && w && people.some((k) => w[k])) {
      const rx = people.map((k) => w[k]).filter(Boolean).flatMap((x) => x.match || ["vagt"]);
      if (rx.some((m) => title.toLowerCase().includes(String(m).toLowerCase()))) kind = "work";
    }
    // Info-aftaler (fx "Vinduespudser"): ingen person, vises med ikon i stedet for "Fælles".
    let info = null;
    if (kind === "event" && !people.length) {
      const r = (c.info || []).find((x) => x && x.match && title.toLowerCase().includes(String(x.match).toLowerCase()));
      if (r) info = r.icon || "mdi:information-outline";
    }
    return { title, people, kind, start: s.d, end: e.d, allDay: s.allDay, source, info };
  }

  _infoIc(e) {
    return e.info ? `<ha-icon class="infoic" icon="${esc(e.info)}"></ha-icon>` : "";
  }

  // Fødselsdage fra config (med årstal, så alderen kan vises). Navne står kun i dashboardets config.
  _birthdayEvents(from, to) {
    const out = [];
    for (const b of this._config.birthdays || []) {
      const m = String(b.date || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!m) continue;
      for (let y = from.getFullYear(); y <= to.getFullYear(); y++) {
        const d = new Date(y, Number(m[2]) - 1, Number(m[3]));
        if (d < from || d >= to) continue;
        const age = y - Number(m[1]);
        out.push({ title: `${b.name} fylder ${age}`, name: b.name, age, people: b.key ? [b.key] : [], kind: "birthday", own: true, start: d, end: addDays(d, 1), allDay: true, source: "config" });
      }
    }
    return out;
  }

  async _load() {
    if (!this._hass) return;
    this._chLoadHelp().then(() => this._render()).catch(() => {});
    const c = this._config;
    const today = startOfDay(new Date());
    const monday = addDays(today, -((today.getDay() + 6) % 7));
    const end = addDays(today, Math.max((c.days_ahead || 30) + 1, (c.calendar_weeks || 6) * 7 + 1));
    const sources = [c.family_calendar, c.birthday_calendar, c.holiday_calendar, ...c.people.map((p) => p.calendar).filter(Boolean)];
    const results = await Promise.all(sources.map((src) => this._fetch(src, monday, end).then((list) => list.map((r) => this._classify(r, src)))));
    // v1.43: private kalendere, hvor kun aftaler med bestemte præfikser (fx "JB") kommer med. Resten forbliver private.
    const filt = await Promise.all(
      (c.filtered_calendars || []).filter((f) => f && f.entity).map((f) => {
        const pre = (f.prefixes || []).map((x) => String(x).toLowerCase());
        return this._fetch(f.entity, monday, end).then((list) =>
          list
            .filter((r) => {
              const m = String(r.summary || "").trim().match(/^([\p{L}]+)/u);
              return m && pre.includes(m[1].toLowerCase());
            })
            .map((r) => this._classify(r, f.entity))
        );
      })
    );
    const seenEv = new Set();
    const all = [...results.flat(), ...filt.flat()].filter((e) => {
      if (!e) return false;
      const k = e.title.toLowerCase() + "|" + e.start.getTime() + "|" + e.people.join(",");
      if (seenEv.has(k)) return false;
      seenEv.add(k);
      return true;
    });
    all.forEach((e) => (e.title = this._plainTitle(e)));
    this._events = [...all, ...this._birthdayEvents(monday, end)].sort((a, b) => a.start - b.start || (b.allDay - a.allDay));
    this._loadedDay = today.getTime();
    this._render();
  }

  _subscribeShopping() {
    const t = this._config.shopping;
    if (!t || !this._hass || !this._hass.states[t] || this._unsubShop) return;
    try {
      this._unsubShop = this._hass.connection.subscribeMessage(
        (msg) => {
          this._shopItems = msg.items || [];
          if (this._fon()) this._fsFlush();
          this._render();
        },
        { type: "todo/item/subscribe", entity_id: t }
      );
      this._unsubShop.catch((e) => console.warn("Familietavle: indkøb", e));
    } catch (e) {
      console.warn("Familietavle: indkøb", e);
    }
  }

  /* ---------- Opgaver (Donetick via todo) ---------- */

  _chCfg() {
    return this._config.chores || null;
  }

  _chLists() {
    const c = this._chCfg();
    if (!c) return [];
    return [c.all, ...Object.values(c.people || {})].filter(Boolean);
  }

  _subscribeChores() {
    if (!this._hass || !this.isConnected) return;
    this._chUnsub = this._chUnsub || {};
    this._chItems = this._chItems || {};
    for (const t of this._chLists()) {
      if (this._chUnsub[t] || !this._hass.states[t]) continue;
      try {
        this._chUnsub[t] = this._hass.connection.subscribeMessage(
          (msg) => {
            this._chItems[t] = msg.items || [];
            this._render();
          },
          { type: "todo/item/subscribe", entity_id: t }
        );
        this._chUnsub[t].catch((e) => {
          console.warn("Familietavle: opgaver", e);
          delete this._chUnsub[t];
        });
      } catch (e) {
        console.warn("Familietavle: opgaver", e);
      }
    }
  }

  _chId(uid) {
    return String(uid || "").split("--")[0];
  }

  _chOwners(uid) {
    const c = this._chCfg() || {};
    const id = this._chId(uid);
    return Object.entries(c.people || {})
      .filter(([, t]) => (this._chItems?.[t] || []).some((i) => this._chId(i.uid) === id))
      .map(([k]) => k);
  }

  /* Donetick-data fra All Tasks-listens attributter */
  _chAttr() {
    const c = this._chCfg();
    return (c && c.all && this._hass?.states[c.all]?.attributes) || {};
  }

  _chUsers() {
    const c = this._chCfg() || {};
    const map = {};
    for (const [id, k] of Object.entries(c.users || {})) map[String(id)] = k;
    for (const m of this._chAttr().circle_members || []) {
      if (map[String(m.user_id)]) continue;
      const p = this._config.people.find((x) => x.name.toLowerCase() === String(m.display_name || "").toLowerCase());
      if (p) map[String(m.user_id)] = p.key;
    }
    return map;
  }

  _chIdOf(key) {
    const u = this._chUsers();
    const id = Object.keys(u).find((k) => u[k] === key);
    return id ? Number(id) : null;
  }

  _chTasks() {
    const u = this._chUsers();
    return (this._chAttr().tasks || []).map((t) => {
      const ids = (t.assignee_ids && t.assignee_ids.length ? t.assignee_ids : t.assigned_to != null ? [t.assigned_to] : []).map(String);
      return { id: t.task_id, name: t.name, desc: t.description || "", due: t.next_due_date ? new Date(t.next_due_date) : null, who: ids.map((x) => u[x]).filter(Boolean), raw: t };
    });
  }

  _chDoneToday() {
    const u = this._chUsers();
    const members = this._chAttr().circle_members || [];
    const today = startOfDay(new Date());
    const out = (this._chAttr().completed_tasks || []).map((d) => {
      const byId = d.completed_by ?? d.completed_by_id ?? d.user_id ?? d.performed_by;
      let key = byId != null ? u[String(byId)] : null;
      if (!key && (d.completed_by_name || d.completed_by_display_name)) {
        const nm = String(d.completed_by_name || d.completed_by_display_name).toLowerCase();
        const m = members.find((x) => String(x.display_name).toLowerCase() === nm);
        key = m ? u[String(m.user_id)] : null;
      }
      const at = d.completed_at || d.performed_at || d.completed_date || d.updated_at;
      return { id: d.task_id ?? d.chore_id, name: d.name || d.summary || d.task_name || "", key, at: at ? new Date(at) : null };
    }).filter((d) => !d.at || d.at >= today);
    for (const [id, l] of Object.entries(this._chLocal || {})) if (l.at >= today && !out.some((d) => String(d.id) === id)) out.push(l);
    return out;
  }

  _chIcon(name) {
    const n = String(name).toLowerCase();
    const map = [[/støvsug/, "mdi:vacuum-outline"], [/seng/, "mdi:bed-outline"], [/skrald|affald|pap/, "mdi:trash-can-outline"], [/tøj|vasketøj/, "mdi:hanger"], [/opvask/, "mdi:dishwasher"], [/blomst|plante|vande /, "mdi:watering-can-outline"], [/toilet|bad|bruser|kalk/, "mdi:shower-head"], [/vindue/, "mdi:window-closed-variant"], [/ovn/, "mdi:stove"], [/afløb/, "mdi:pipe-leak"], [/dyne/, "mdi:bed-king-outline"], [/madras/, "mdi:bed-empty"], [/hæk|græs|have|ukrudt/, "mdi:grass"], [/tagrende|tag/, "mdi:home-roof"], [/røgalarm/, "mdi:smoke-detector-variant"], [/hpfi|relæ|el/, "mdi:flash-alert-outline"], [/emhætte/, "mdi:fan"], [/plæneklipper|robot/, "mdi:robot-mower-outline"], [/bord|mad/, "mdi:silverware-fork-knife"]];
    const f = map.find(([r]) => r.test(n));
    return f ? f[1] : "mdi:checkbox-blank-circle-outline";
  }

  _chBadges(keys) {
    if (!keys.length) return "";
    return keys
      .map((k) => this._config.people.find((p) => p.key === k))
      .filter(Boolean)
      .map((p) => `<span class="chwho" style="background:${p.color}" title="${esc(p.name)}">${esc(p.key)}</span>`)
      .join("");
  }

  _chLate(t) {
    if (!t.due) return 0;
    return Math.floor((startOfDay(new Date()) - startOfDay(t.due)) / 86400000);
  }

  // v1.53: rund ✓-boks ved ikonet (forsiden). Klaret = flueben i personens farve.
  _chBox(id, doneKey) {
    if (doneKey !== undefined) {
      const p = this._person(doneKey);
      return `<span class="chbox on" style="--bc:${p ? p.color : "#2c9a5a"}" title="${esc(p ? "Klaret af " + p.name : "Klaret")}"><ha-icon icon="mdi:check-bold"></ha-icon></span>`;
    }
    return `<button class="chbox" data-chok="${id}" aria-label="Markér som klaret"><ha-icon icon="mdi:check-bold"></ha-icon></button>`;
  }

  _chRow(t, key, front) {
    const late = this._chLate(t);
    const busy = this._chBusy === t.id;
    const takeBtn = !key && !t.who.length ? `<button class="chtake" data-chtake="${t.id}">Tag den</button>` : "";
    // Som Stigs: 1 dag = tal på ikonet, 2 dage = flamme (og øverst via sortering), 4 dage = striber.
    return `<div class="chrow ${late >= 4 ? "late" : ""} ${busy ? "busy" : ""}">
      ${front ? this._chBox(t.id) : ""}<span class="chico"><ha-icon icon="${this._chIcon(t.name)}"></ha-icon>${late >= 1 ? `<span class="chlate" title="${late} ${late === 1 ? "dag" : "dage"} over">${late}</span>` : ""}${late >= 2 ? `<ha-icon class="chfire" icon="mdi:fire"></ha-icon>` : ""}</span>
      <span class="chname"><b>${esc(t.name)}</b>${t.desc ? `<small>${esc(t.desc.split("\n")[0].slice(0, 70))}</small>` : ""}</span>
      ${this._chBadges(t.who)}
      ${takeBtn}
      ${front ? "" : `<button class="chok" data-chok="${t.id}" title="Markér som udført" aria-label="Udført: ${esc(t.name)}"><ha-icon icon="mdi:check-bold"></ha-icon></button>`}
    </div>`;
  }

  _chHelpers() {
    const h = this._chHelp || {};
    const ks = Object.keys(h).filter((k) => h[k] > 0);
    return ks;
  }

  async _chLoadHelp() {
    const c = this._chCfg();
    if (!c || !this._hass) return;
    const cal = c.activity || Object.keys(this._hass.states).find((e) => e.startsWith("calendar.") && /donetick.*activity_log$/.test(e));
    if (!cal) return;
    const end = new Date();
    const start = addDays(startOfDay(end), -6);
    const evs = await this._fetch(cal, start, addDays(end, 1));
    const members = this._chAttr().circle_members || [];
    const u = this._chUsers();
    const h = {};
    const hd = {};
    for (const e of evs) {
      const ws = parseWhen(e.start);
      const di = ws ? Math.round((startOfDay(ws.d) - start) / 86400000) : -1;
      const txt = `${e.summary || ""}\n${e.description || ""}`.toLowerCase();
      for (const m of members) {
        const nm = String(m.display_name || "").toLowerCase();
        if (nm && new RegExp(`(^|[^a-zæøå])${nm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-zæøå]|$)`).test(txt)) {
          const k = u[String(m.user_id)];
          if (k) {
            h[k] = (h[k] || 0) + 1;
            if (di >= 0 && di < 7) (hd[k] = hd[k] || new Set()).add(di);
          }
        }
      }
    }
    this._chHelp = h;
    this._chHelpDays = hd;
  }

  // Prikrække som Stigs: 7 dage (6 dage siden … i dag), udfyldt når personen har klaret en opgave den dag.
  _chMyWeek(key) {
    const p = this._person(key);
    if (!p) return "";
    const set = new Set((this._chHelpDays || {})[key] || []);
    if (this._chDoneToday().some((d) => d.key === key)) set.add(6);
    const today = startOfDay(new Date());
    const dots = [0, 1, 2, 3, 4, 5, 6]
      .map((i) => {
        const d = addDays(today, i - 6);
        return `<span class="chday7 ${set.has(i) ? "on" : ""}"><i style="${set.has(i) ? `background:${p.color};border-color:${p.color}` : ""}"></i><small>${i === 6 ? "i dag" : DAY_SHORT[d.getDay()].slice(0, 2).toLowerCase()}</small></span>`;
      })
      .join("");
    return `<div class="chweek">${dots}<span class="chweektxt">Dig: <b>${set.size}</b> af de sidste 7 dage</span></div>`;
  }

  _renderChores(key, pageKey) {
    const c = this._chCfg();
    if (!c || !this._hass) return "";
    if (!c.all || !this._hass.states[c.all]) return "";
    const horizon = Number(c.days_ahead ?? 7);
    const now = new Date();
    const eod = addDays(startOfDay(now), 1);
    const done = this._chDoneToday();
    const doneIds = new Set(done.map((d) => String(d.id)));
    const all = this._chTasks().filter((t) => !doneIds.has(String(t.id)) || (t.due && t.due >= eod));
    if (key) {
      const mine = all.filter((t) => t.who.includes(key) && (!t.due || t.due < addDays(eod, horizon)));
      const myDone = done.filter((d) => d.key === key);
      return `<div class="card chcard">
        <div class="chead"><h2>Mine opgaver</h2>${myDone.length ? `<span class="sub">${myDone.length} klaret i dag</span>` : ""}</div>
        ${mine.length ? `<div class="chlist">${mine.map((t) => this._chRow(t, key)).join("")}</div>` : `<div class="empty">Ingen opgaver lige nu.</div>`}
        ${this._ciChoresBtn(key)}
      </div>`;
    }
    const todayList = all.filter((t) => t.due && t.due < eod).sort((a, b) => a.due - b.due);
    const next = all.filter((t) => t.due && t.due >= eod && t.due < addDays(eod, Number(c.next_days ?? 7))).sort((a, b) => a.due - b.due);
    const total = todayList.length + done.length;
    const segs = done.map((d) => {
      const p = this._config.people.find((x) => x.key === d.key);
      return `<i style="background:${p ? p.color : "var(--muted)"}"></i>`;
    }).join("") + todayList.map(() => `<i class="rest"></i>`).join("");
    const helpers = this._chHelpers();
    const nPeople = Object.keys(this._chUsers()).length || this._config.people.length;
    const helpPanel = this._chHelpOpen
      ? `<div class="chhelp">${this._config.people.map((p) => `<span><span class="chwho" style="background:${p.color}">${esc(p.key)}</span>${esc(p.name)} <b>${(this._chHelp || {})[p.key] || 0}</b></span>`).join("")}</div>`
      : "";
    const front = !pageKey;
    const doneRows = done
      .map((d) => {
        const p = this._config.people.find((x) => x.key === d.key);
        if (front) return `<div class="chrow done">${this._chBox(d.id, d.key || null)}<span class="chico"><ha-icon icon="${this._chIcon(d.name)}"></ha-icon></span><span class="chname"><s>${esc(d.name)}</s></span><span class="chby" style="--nc:${p ? p.color : "var(--muted)"};color:var(--nc)">${esc(p ? p.name : "")}${d.at ? ` · ${hm(d.at)}` : ""}</span></div>`;
        return `<div class="chrow done"><span class="chico"><ha-icon icon="mdi:check"></ha-icon></span><span class="chname"><s>${esc(d.name)}</s></span><span class="chby" style="--nc:${p ? p.color : "var(--muted)"};color:var(--nc)">${esc(p ? p.name : "")}${d.at ? ` · ${hm(d.at)}` : ""}</span></div>`;
      })
      .join("");
    const nextRows = next
      .map((t) => `<div class="chrow soon ${this._chBusy === t.id ? "busy" : ""}">${front ? this._chBox(t.id) : ""}<span class="chico"><ha-icon icon="${this._chIcon(t.name)}"></ha-icon></span><span class="chname">${esc(t.name)}</span>${this._chBadges(t.who)}<span class="chday">${startOfDay(t.due) - eod === 0 ? "i morgen" : `${DAY_LONG[t.due.getDay()]} ${t.due.getDate()}.`}</span></div>`)
      .join("");
    return `<div class="card chcard">
      ${front && this._yCfg && (this._config.buttons || []).some((b) => b.page === "year")
        ? `<div class="chead ucal" data-page="year" role="button" tabindex="0" aria-label="Åbn årshjulet"><h2>${esc(c.title || "Fælles opgaver")}</h2><span class="sub">${total ? `${done.length} af ${total} klaret` : ""}</span>${this._staleTag(this._hass.states[c.all].state === "unavailable" ? this._hass.states[c.all].last_changed : null, 0)}<ha-icon icon="mdi:chevron-right"></ha-icon></div>`
        : `<div class="chead"><h2>${esc(c.title || "Fælles opgaver")}</h2><span class="sub">${total ? `${done.length} af ${total} klaret` : ""}</span></div>`}
      ${total ? `<div class="chbar">${segs}</div>` : ""}
      <button class="chhelpbtn" data-chhelp>${helpers.length} af ${nPeople} har hjulpet de sidste 7 dage ${this._chHelpOpen ? "‹" : "›"}</button>
      ${helpPanel}
      ${pageKey ? this._chMyWeek(pageKey) : ""}
      <div class="chlist">
        ${todayList.map((t) => this._chRow(t, null, front)).join("")}
        ${doneRows}
        ${!todayList.length && !done.length ? `<div class="empty">Ingen fælles opgaver i dag.</div>` : ""}
        ${nextRows ? `<div class="chsub">De næste dage</div>${nextRows}` : ""}
      </div>
    </div>`;
  }

  _renderChPick() {
    const pk = this._chPick;
    const t = this._chTasks().find((x) => x.id === pk.id) || (pk.name ? { name: pk.name } : null);
    if (pk.sure) {
      const p = this._person(pk.sure);
      return `<div class="overlay" data-chpickclose><div class="modal chpick" role="dialog" aria-modal="true">
        <h2>Er du sikker?</h2>
        <p class="chsure"><span class="chwho big" style="background:${p.color}">${esc(p.key)}</span><span>«${esc(t ? t.name : "")}» er klaret af <b>${esc(p.name)}</b>.</span></p>
        <div class="addbtns"><button class="soft big" data-chpickcancel>Nej</button><button class="bdark big" data-chsureyes>Ja</button></div>
      </div></div>`;
    }
    const q = pk.mode === "take" ? `Hvem tager «${esc(t ? t.name : "")}»?` : `Hvem lavede «${esc(t ? t.name : "")}»?`;
    const ppl = this._config.people.filter((p) => this._chIdOf(p.key) != null);
    return `<div class="overlay" data-chpickclose><div class="modal chpick" role="dialog" aria-modal="true">
      <h2>${q}</h2>
      <div class="chpeople">${ppl.map((p) => `<button data-chpickp="${esc(p.key)}" style="--pc:${p.color}"><span class="chwho big" style="background:${p.color}">${esc(p.key)}</span>${esc(p.name)}</button>`).join("")}</div>
      <button class="mini" data-chpickcancel>Annullér</button>
    </div></div>`;
  }

  async _chAct(mode, id, key) {
    const uid = this._chIdOf(key);
    if (uid == null) return;
    this._chPick = null;
    this._chBusy = id;
    this._render();
    try {
      if (mode === "take") {
        await this._hass.callService("donetick", "update_task", { task_id: id, assigned_to: uid });
      } else {
        await this._hass.callService("donetick", "complete_task", { task_id: id, completed_by: uid });
        const t = this._chTasks().find((x) => x.id === id) || (this._chPickName ? { name: this._chPickName } : null);
        this._chLocal = { ...(this._chLocal || {}), [String(id)]: { id, name: t ? t.name : "", key, at: new Date(), year: !!this._chPickEnt } };
        this._chHelp = { ...(this._chHelp || {}), [key]: ((this._chHelp || {})[key] || 0) + 1 };
      }
      const c = this._chCfg();
      this._hass.callService("homeassistant", "update_entity", { entity_id: [c.all, ...Object.values(c.people || {}), this._chPickEnt].filter(Boolean) }).catch(() => {});
      this._chPickEnt = this._chPickName = null;
    } catch (e) {
      console.warn("Familietavle: opgaver", e);
    }
    setTimeout(() => {
      this._chBusy = null;
      this._render();
    }, 700);
  }

  _bindChores(pageKey) {
    const q = (sel) => this.shadowRoot.querySelectorAll(sel);
    q("[data-chok]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = Number(b.getAttribute("data-chok"));
        if (pageKey) {
          const t = this._chTasks().find((x) => x.id === id);
          this._confirm = { confirm: `Er du sikker? «${t ? t.name : "Opgaven"}» er klaret.`, run: () => this._chAct("done", id, pageKey) };
          return this._render();
        }
        this._chPick = { mode: "done", id };
        this._render();
      })
    );
    q("[data-chtake]").forEach((b) =>
      b.addEventListener("click", () => {
        if (pageKey) return this._chAct("take", Number(b.getAttribute("data-chtake")), pageKey);
        this._chPick = { mode: "take", id: Number(b.getAttribute("data-chtake")) };
        this._render();
      })
    );
    q("[data-ychok]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = Number(b.getAttribute("data-ychok"));
        const t = this._yDonetick().find((x) => x.id === id);
        this._chPickName = t ? t.name : null;
        this._chPickEnt = t ? t.ent : null;
        this._chPick = { mode: "done", id, name: this._chPickName };
        this._render();
      })
    );
    const h = this.shadowRoot.querySelector("[data-chhelp]");
    if (h) h.addEventListener("click", () => { this._chHelpOpen = !this._chHelpOpen; this._render(); });
    if (this._chPick) {
      const ov = this.shadowRoot.querySelector("[data-chpickclose]");
      ov.addEventListener("click", (e) => { if (e.target === ov) { this._chPick = null; this._render(); } });
      this.shadowRoot.querySelector("[data-chpickcancel]").addEventListener("click", () => { this._chPick = null; this._render(); });
      q("[data-chpickp]").forEach((b) => b.addEventListener("click", () => {
        const k = b.getAttribute("data-chpickp");
        if (this._chPick.mode === "done") { this._chPick = { ...this._chPick, sure: k }; this._render(); return; }
        this._chAct(this._chPick.mode, this._chPick.id, k);
      }));
      const sy = this.shadowRoot.querySelector("[data-chsureyes]");
      if (sy) sy.addEventListener("click", () => this._chAct("done", this._chPick.id, this._chPick.sure));
    }
  }

  _shop(service, data) {
    return this._hass.callService("todo", service, data, { entity_id: this._config.shopping }).catch((e) => console.warn("Familietavle: indkøb", e));
  }

  _shopAdd(text) {
    const v = (text || "").trim();
    if (!v) return;
    const open = (this._shopItems || []).find((i) => i.status === "needs_action" && i.summary.toLowerCase() === v.toLowerCase());
    if (open) return;
    const done = (this._shopItems || []).find((i) => i.status === "completed" && i.summary.toLowerCase() === v.toLowerCase());
    if (done) return this._shop("update_item", { item: done.uid, status: "needs_action" });
    return this._shop("add_item", { item: v });
  }

  _renderShopping() {
    const items = this._shopItems || [];
    const wp = this._config.wish_prefix || "Ønske";
    const isWish = (i) => i.summary.toLowerCase().startsWith(wp.toLowerCase() + ":") || i.summary.toLowerCase().startsWith(wp.toLowerCase() + " (");
    const open = items.filter((i) => i.status === "needs_action" && !isWish(i));
    const wishes = items.filter((i) => i.status === "needs_action" && isWish(i));
    const done = items.filter((i) => i.status === "completed").slice(0, 15);
    const row = (i) => `<label class="sitem ${i.status === "completed" ? "done" : ""}">
        <input type="checkbox" data-uid="${esc(i.uid)}" ${i.status === "completed" ? "checked" : ""}><span>${esc(i.summary)}</span></label>`;
    const wishRow = (i) => {
      const txt = i.summary.replace(/^[^:]*:\s*/, "");
      const who = (i.summary.match(/\(([^)]+)\)/) || [])[1];
      return `<div class="sitem wish"><span class="wtxt2">${esc(txt)}${who ? ` <small>${esc(who)}</small>` : ""}</span>
        <button class="mini ok" data-wish-ok="${esc(i.uid)}" data-wish-txt="${esc(txt)}">Køb</button><button class="mini" data-wish-no="${esc(i.uid)}">Nej tak</button></div>`;
    };
    const list = `
        <div class="mhead"><h2>Indkøb</h2><div class="mbtns"><button class="bdark" data-shop-add>+ Opret</button><button class="x" data-close aria-label="Luk">×</button></div></div>
        <div class="eyebrow">Mangler · ${open.length}</div>
        <div class="slist">${open.length ? open.map(row).join("") : '<div class="empty pad">Intet mangler.</div>'}${done.map(row).join("")}</div>
        ${done.length ? `<div class="right"><button class="link" data-clear-done>Ryd afkrydsede</button></div>` : ""}
        ${wishes.length ? `<div class="eyebrow wishhead">Ønsker · ${wishes.length}${this._config.adult_pin && this._wishFree() ? `<button class="mini" data-wish-lock><ha-icon icon="mdi:lock-open-variant-outline"></ha-icon>Lås</button>` : ""}</div><div class="slist">${wishes.map(wishRow).join("")}</div>` : ""}`;

    const cats = this._config.shopping_categories || [];
    const cat = this._shopCat != null ? cats[this._shopCat] : null;
    const draftSet = new Set(this._splitDraft(this._shopDraft).map((x) => x.toLowerCase()));
    const chip = (q, attr) => `<button class="qchip ${draftSet.has(q.toLowerCase()) ? "on" : ""}" ${attr}="${esc(q)}">${draftSet.has(q.toLowerCase()) ? "✓ " : ""}${esc(q)}</button>`;
    const groupsOf = (c) => c.groups || [{ name: "", items: c.items || [] }];
    const parts = (this._shopDraft || "").split(",");
    const token = (parts[parts.length - 1] || "").trim().toLowerCase();
    let matches = [];
    if (!cat && token.length >= 2) {
      const seen = new Set();
      for (const c of cats)
        for (const g of groupsOf(c))
          for (const it of g.items)
            if (it.toLowerCase().includes(token) && !seen.has(it.toLowerCase())) {
              seen.add(it.toLowerCase());
              matches.push(it);
            }
      matches.sort((x, y) => x.toLowerCase().indexOf(token) - y.toLowerCase().indexOf(token));
      matches = matches.slice(0, 30);
    }
    const grid = cat
      ? `<div class="cathead"><button class="mini" data-cat-back>‹ Alle kategorier</button><b>${cat.icon} ${esc(cat.name)}</b></div>
         <div class="catitems">${groupsOf(cat)
           .map((g) => `${g.name ? `<div class="eyebrow">${esc(g.name)}</div>` : ""}<div class="quick">${g.items.map((q) => chip(q, "data-pick")).join("")}</div>`)
           .join("")}</div>`
      : token.length >= 2
      ? `<div class="eyebrow">Forslag</div><div class="catitems"><div class="quick">${
          matches.length ? matches.map((q) => chip(q, "data-suggest")).join("") : '<span class="empty">Ingen forslag – tryk "Vi mangler" for at tilføje det, du har skrevet.</span>'
        }</div></div>`
      : `<div class="catgrid">${cats
          .map((c, i) => `<button class="cat" data-cat="${i}"><span class="ce">${c.icon}</span><span>${esc(c.name)}</span></button>`)
          .join("")}</div>`;
    const add = `
        <div class="mhead"><h2>Tilføj til indkøb</h2><button class="x" data-close-add aria-label="Tilbage">×</button></div>
        <div class="addrow"><input id="shopinput" type="text" placeholder="Vælg nedenfor eller skriv her" autocomplete="off"><button class="soft" data-draft-clear>Ryd</button></div>
        ${grid}
        <div class="addbtns"><button class="bdark big" data-submit="need">Vi mangler</button><button class="soft big" data-submit="wish">Jeg ønsker</button></div>
        <div class="foot">Mangler = vi er løbet tør. Ønsker = noget, du har lyst til – ${esc(this._config.wish_decider || "de voksne")} bestemmer.</div>`;
    return `<div class="overlay" data-close-overlay>
      <div class="modal ${this._shopView === "add" ? "addm" : ""}" role="dialog" aria-label="Indkøb">${this._shopView === "add" ? add : list}</div>
    </div>`;
  }

  _splitDraft(t) {
    return (t || "").split(",").map((x) => x.trim()).filter(Boolean);
  }

  _subscribeWeather() {
    const w = this._config.weather;
    if (!w || !this._hass || !this._hass.states[w] || this._unsubWeather) return;
    try {
      this._unsubWeather = this._hass.connection.subscribeMessage(
        (msg) => {
          this._forecast = msg.forecast || [];
          this._render();
        },
        { type: "weather/subscribe_forecast", forecast_type: "daily", entity_id: w }
      );
      this._unsubWeather.catch((e) => console.warn("Familietavle: vejrudsigt", e));
    } catch (e) {
      console.warn("Familietavle: vejrudsigt", e);
    }
  }

  _subscribeHourly() {
    const w = this._config.weather;
    if (!w || !this._hass || !this._hass.states[w] || this._unsubHourly) return;
    try {
      this._unsubHourly = this._hass.connection.subscribeMessage(
        (msg) => {
          this._hourly = msg.forecast || [];
          if (this._page === "weather" || !this._page || this._page === "home") this._render();
        },
        { type: "weather/subscribe_forecast", forecast_type: "hourly", entity_id: w }
      );
      this._unsubHourly.catch((e) => {
        console.warn("Familietavle: timeprognose", e);
        this._hourlyFailed = true;
      });
    } catch (e) {
      console.warn("Familietavle: timeprognose", e);
    }
  }

  _tick() {
    const now = new Date();
    if (this._loadedDay && startOfDay(now).getTime() !== this._loadedDay) {
      this._load();
      return;
    }
    const el = this.shadowRoot && this.shadowRoot.getElementById("clock");
    if (el) el.textContent = hm(now).replace(".", ":");
    // Skift til "I morgen"-visning / nyt tema uden at vente på en HA-opdatering.
    const sig = `${now.getHours() >= Number(this._config.evening_from ?? 19)}|${this._season(now)}|${this._glas() ? this._mood(now) : ""}`;
    if (this._tickSig && this._tickSig !== sig) this._render();
    this._tickSig = sig;
    if (this._fon()) this._fonTick(now);
  }

  _secTick() {
    this._saverTick();
    const el = this.shadowRoot && this.shadowRoot.getElementById("nycd");
    if (!el) return;
    const now = new Date();
    const ms = new Date(now.getFullYear() + 1, 0, 1) - now;
    if (ms <= 0 || now.getMonth() === 0) return this._render();
    const sec = Math.floor(ms / 1000);
    el.textContent = `${Math.floor(sec / 3600)}:${pad(Math.floor((sec % 3600) / 60))}:${pad(sec % 60)}`;
  }

  /* ---------- v1.53: jule- og nytårstema + nedtællinger ---------- */
  _season(now) {
    if (this._config.season === false) return "";
    const m = now.getMonth(), d = now.getDate();
    if (m === 11 && d <= 27) return "xmas";
    if ((m === 11 && d >= 28) || (m === 0 && d === 1)) return "ny";
    return "";
  }

  _cdChip(icon, big, small, extra) {
    return `<div class="wchip cdchip"><span class="cdico">${icon}${extra || ""}</span><div><b>${big}</b><span>${small}</span></div></div>`;
  }

  _countdowns(now) {
    const today = startOfDay(now);
    const days = (d) => Math.round((startOfDay(d) - today) / 86400000);
    const out = [];
    const se = this._season(now);
    const m = now.getMonth(), d = now.getDate(), y = now.getFullYear();
    if (se === "xmas") {
      const n = days(new Date(y, 11, 24));
      const lage = d <= 24 ? `<span class="cdlage" title="Julekalender">${d}</span>` : "";
      if (n > 1) out.push(this._cdChip("🎄", `${n} dage`, "til juleaften", lage));
      else if (n === 1) out.push(this._cdChip("🎄", "I morgen", "er det juleaften", lage));
      else if (n === 0) out.push(this._cdChip("🎁", "Glædelig jul!", "Juleaften i dag", lage));
      else out.push(this._cdChip("⭐", "God jul", `${d}. juledag`.replace("25.", "1.").replace("26.", "2.").replace("27.", "3.")));
    } else if (se === "ny") {
      if (m === 0) out.push(this._cdChip("🎆", `Godt nytår ${y}!`, "Velkommen til det nye år"));
      else if (d < 31) { const n = days(new Date(y, 11, 31)); out.push(this._cdChip("🎆", n === 1 ? "I morgen" : `${n} dage`, n === 1 ? "er det nytårsaften" : "til nytårsaften")); }
      else if (now.getHours() < 20) out.push(this._cdChip("🥂", "Nytårsaften", `i aften · ${y + 1} om lidt`));
      else {
        const sec = Math.max(0, Math.floor((new Date(y + 1, 0, 1) - now) / 1000));
        out.push(this._cdChip("🎆", `<span id="nycd">${Math.floor(sec / 3600)}:${pad(Math.floor((sec % 3600) / 60))}:${pad(sec % 60)}</span>`, `til ${y + 1}`));
      }
    }
    for (const c of this._config.countdowns || []) {
      if (!c || !c.date || !c.name) continue;
      const n = days(new Date(c.date + "T12:00:00"));
      if (n < 0 || n > Number(c.from_days ?? 30)) continue;
      const ic = c.emoji ? esc(c.emoji) : `<ha-icon icon="${esc(c.icon || "mdi:calendar-star")}"></ha-icon>`;
      out.push(this._cdChip(ic, n === 0 ? "I dag" : n === 1 ? "I morgen" : `${n} dage`, n === 0 ? esc(c.name) : `til ${esc(c.name)}`));
    }
    return out.join("");
  }

  /* ---------- visning ---------- */

  _dark() {
    const m = this._config.mode;
    if (m === "dark") return true;
    if (m === "light") return false;
    const sun = this._hass && this._hass.states["sun.sun"];
    if (sun) return sun.state === "below_horizon";
    return !!(this._hass && this._hass.themes && this._hass.themes.darkMode);
  }

  // v1.70: udseende. glas er standard; style: "glow" (gammelt) og "flat" findes stadig.
  _glas() {
    return !["flat", "glow"].includes(this._config.style);
  }

  // v1.82: de rolige flader (telefon og den store vægskærm) deler farver og enkle søjler.
  _calm() {
    return this._fon() || (this._glas() && this._vid());
  }

  _vid() {
    return matchMedia("(min-width: 1400px) and (orientation: landscape)").matches;
  }

  // morgen = den første time og et kvarter efter solopgang, dag = resten af tiden solen er oppe,
  // aften = den første time og et kvarter efter solnedgang, ellers nat.
  _mood(now) {
    const dark = this._dark();
    const a = this._hass?.states["sun.sun"]?.attributes || {};
    const last = Date.parse((dark ? a.next_setting : a.next_rising) || "") - 86400000;
    const fresh = !["dark", "light"].includes(this._config.mode) && now >= last - 300000 && now - last < 75 * 60000;
    return dark ? (fresh ? "aften" : "nat") : fresh ? "morgen" : "dag";
  }

  _person(key) {
    return this._config.people.find((p) => p.key === key);
  }

  _badges(ev) {
    return ev.people
      .map((k) => {
        const p = this._person(k);
        return p ? `<span class="badge" style="--pc:${p.color}" title="${esc(p.name)}">${esc(p.key)}</span>` : "";
      })
      .join("");
  }

  _timeLabel(ev, day) {
    const dayEnd = addDays(day, 1);
    const coversDay = ev.start <= day && ev.end >= dayEnd;
    if (ev.allDay || coversDay) return "Hele dagen";
    const startsToday = ev.start >= day;
    const endsToday = ev.end <= dayEnd;
    if (startsToday && endsToday) return `${hm(ev.start)}–${hm(ev.end)}`;
    if (startsToday) return `fra ${hm(ev.start)}`;
    return `til ${hm(ev.end)}`;
  }

  _onDay(day) {
    const next = addDays(day, 1);
    const evs = this._events.filter((e) => e.start < next && e.end > day);
    return this._oneHol(evs);
  }

  // v1.68: helligdagskalenderen har både "Nytår" og "Nytårsaften" samme dag. Vis kun den mest præcise.
  _oneHol(evs) {
    const hol = evs.filter((e) => e.kind === "holiday");
    return evs.filter((e) => e.kind !== "holiday" || !hol.some((h) => sameDay(h.start, e.start) && h.title.length > e.title.length && h.title.toLowerCase().startsWith(e.title.toLowerCase())));
  }

  // v1.68: "Dagvagt 6:45-19" -> "Dagvagt", når tiden i titlen er præcis aftalens egen tid (den vises ved siden af).
  _plainTitle(e) {
    if (e.allDay || (e.kind !== "event" && e.kind !== "work")) return e.title;
    const m = /^(.*\S)\s+(?:kl\.?\s*)?(\d{1,2})(?:[:.](\d{2}))?\s*[-–]\s*(\d{1,2})(?:[:.](\d{2}))?$/i.exec(e.title);
    const is = (d, h, mi) => d.getHours() === Number(h) % 24 && d.getMinutes() === Number(mi || 0);
    return m && is(e.start, m[2], m[3]) && is(e.end, m[4], m[5]) ? m[1] : e.title;
  }

  // v1.53: affald i morgen (skraldespand ud i aften) + vejret i morgen tidlig, vist øverst i "I morgen".
  _renderTomorrowExtras(day) {
    const out = [];
    for (const w of this._wasteOn(day)) out.push(`<span class="tmchip waste"><ha-icon icon="${esc(w.icon)}"></ha-icon>${esc(w.title)} tømmes · stil spanden ud i aften</span>`);
    // v1.59: hele dagens vejr fra dagsprognosen + UV-advarsel (fra UV 3 anbefales solcreme).
    this._subscribeWeather();
    const ws = this._hass && this._hass.states[this._config.weather];
    const wu = (ws && ws.attributes.wind_speed_unit) || "m/s";
    const dly = (this._forecast || []).find((f) => sameDay(new Date(f.datetime), day));
    const n1 = (v) => String(Math.round(v * 10) / 10).replace(".", ",");
    // v1.59.2: alt vejr for i morgen på én linje: dagens vejr · Kl. 7–8: vejrtype · UV/solcreme.
    this._subscribeHourly();
    const fc = this._hourly || [];
    const parts = [];
    if (dly) {
      parts.push(WEATHER_TEXT[dly.condition] || "");
      if (dly.temperature != null) parts.push(dly.templow != null ? `${Math.round(dly.templow)}–${Math.round(dly.temperature)}°` : `${Math.round(dly.temperature)}°`);
      if (dly.precipitation) parts.push(`${n1(dly.precipitation)} mm${dly.precipitation_probability != null ? ` (${Math.round(dly.precipitation_probability)} %)` : ""}`);
      const ms = this._wMs(dly.wind_speed, wu); const gust = this._wMs(dly.wind_gust_speed, wu);
      if (ms != null) parts.push(`vind ${Math.round(ms)}${gust != null && gust > ms + 2 ? ` (stød ${Math.round(gust)})` : ""} m/s`);
    }
    const morning = fc.find((f) => { const d = new Date(f.datetime); return sameDay(d, day) && d.getHours() >= 7; });
    if (morning && WEATHER_TEXT[morning.condition]) parts.push(`Kl. 7–8: ${WEATHER_TEXT[morning.condition].toLowerCase()}`);
    const uvs = [dly && dly.uv_index, ...fc.filter((f) => sameDay(new Date(f.datetime), day)).map((f) => f.uv_index)].filter((v) => v != null && !isNaN(v));
    const uv = uvs.length ? Math.max(...uvs) : null;
    if (uv != null && uv >= 3) parts.push(`<b class="uvw">UV ${n1(uv)} · husk solcreme</b>`);
    const txt = parts.filter(Boolean);
    if (txt.length) out.push(`<span class="tmchip wx"><ha-icon icon="${WEATHER_ICON[(dly || morning || {}).condition] || "mdi:weather-cloudy"}"></ha-icon><span>${txt.join(" · ")}</span></span>`);
    return out.length ? `<div class="tmrow">${out.join("")}</div>` : "";
  }

  // v1.53: "data fra i går kl. 14" når en kilde er gammel. Tom streng når data er friske.
  _staleTxt(when, maxH) {
    if (!when) return "";
    const d = when instanceof Date ? when : new Date(String(when).length === 10 ? when + "T12:00:00" : when);
    if (isNaN(d) || Date.now() - d.getTime() < maxH * 3600e3) return "";
    const today = startOfDay(new Date());
    const dd = startOfDay(d);
    const day = sameDay(dd, today) ? "i dag" : sameDay(dd, addDays(today, -1)) ? "i går" : `${d.getDate()}. ${MONTH_SHORT[d.getMonth()]}`;
    return String(when).length === 10 ? `Data fra ${day}` : `Data fra ${day} kl. ${hm(d)}`;
  }

  _staleTag(when, maxH) {
    const t = this._staleTxt(when, maxH);
    return t ? `<span class="stale" title="Kilden er ikke opdateret"><ha-icon icon="mdi:clock-alert-outline"></ha-icon>${esc(t)}</span>` : "";
  }

  _renderToday(today, isTomorrow) {
    const evs = this._onDay(today).filter((e) => e.kind === "event" || e.kind === "work");
    const rows = [{ key: null, name: "Fælles", color: "var(--muted)" }, ...this._config.people];
    // v1.70.1: på den brede forside vises kun dem, der har noget; børnenes point og tjek ind står samlet på én linje nederst.
    if (this._vid()) {
      const list = rows
        .map((p) => {
          const items = this._todayItems(p.key, evs, today);
          return items ? `<div class="prow" style="--pc:${p.color}"><div class="pname">${esc(p.name)}</div><div class="pitems">${items}</div></div>` : "";
        })
        .join("");
      const kids = this._config.people
        .filter((p) => this._ciP(p.key))
        .map((p) => `<span class="pname" style="--pc:${p.color}">${esc(p.name)}<span class="pstars">${this._ciStar(p.key)}${this._ciStatus(p.key)}</span></span>`)
        .join("");
      return (list || `<div class="prow pnone">Ingen aftaler ${isTomorrow ? "i morgen" : "i dag"}</div>`) + (kids ? `<div class="pkids">${kids}</div>` : "");
    }
    return rows
      .map((p) => {
        const items = this._todayItems(p.key, evs, today) || `<span class="none">${isTomorrow ? "Intet i morgen" : "Intet i dag"}</span>`;
        return `<div class="prow" style="--pc:${p.color}">
          <div class="pname">${esc(p.name)}${p.key && this._ciP(p.key) ? `<span class="pstars">${this._ciStar(p.key)}${this._ciStatus(p.key)}</span>` : ""}</div>
          <div class="pitems">${items}</div>
        </div>`;
      })
      .join("");
  }

  // Dagens skoletid og aftaler for én person (key = null: fælles). Tom tekst, når der ikke er noget.
  _todayItems(key, evs, today) {
    const mine = evs.filter((e) => (key ? e.people.includes(key) : e.people.length === 0));
    const sd = key ? this._schoolBlocks(key, today) : [];
    const school = sd.length ? `<span class="chip school"><b>${this._hm2(sd[0].s)}–${this._hm2(sd[sd.length - 1].e)}</b> Skole</span>` : "";
    return school + mine.map((e) => `<span class="chip ${e.info ? "info" : ""}"><b>${esc(this._timeLabel(e, today))}</b> ${this._infoIc(e)}${esc(e.title)}</span>`).join("");
  }

  /* ---------- Skoleskema (sensor.skoleskema_* fra aula-skema-scriptet) ---------- */
  _schoolSt(key) {
    const c = this._config.school;
    const ent = c && c.people && c.people[key];
    return ent ? this._st(ent) : null;
  }

  _hm2(t) {
    const [h, m] = String(t).split(":");
    return `${Number(h)}.${m}`;
  }

  // Timer for en dag, samlet pr. tidspunkt og lagt sammen, når samme fag fortsætter (dobbelttimer).
  _schoolBlocks(key, day) {
    const st = this._schoolSt(key);
    if (!st) return [];
    const hide = ((this._config.school || {}).hide || []).map((x) => String(x).toLowerCase());
    const d = ymd(day);
    // Aula sender skemaet uændret i ferierne. school.free: ["2026-12-23/2027-01-03", "2027-06-05"], begge dage med.
    if (((this._config.school || {}).free || []).some((x) => { const [f, t] = String(x).split("/"); return d >= f.trim() && d <= (t || f).trim(); })) return [];
    const slots = [];
    for (const l of st.attributes.lessons || []) {
      if (l.d !== d || hide.includes(String(l.t).toLowerCase())) continue;
      let sl = slots.find((x) => x.s === l.s);
      if (!sl) slots.push((sl = { s: l.s, e: l.e, t: [], x: [] }));
      if (!sl.t.includes(l.t)) sl.t.push(l.t);
      if (l.x) sl.x.push(l.x);
      if (l.e > sl.e) sl.e = l.e;
    }
    slots.sort((a, b) => a.s.localeCompare(b.s));
    const out = [];
    for (const sl of slots) {
      const prev = out[out.length - 1];
      if (prev && prev.e === sl.s && prev.t.join() === sl.t.join() && prev.x.join() === sl.x.join()) prev.e = sl.e;
      else out.push({ ...sl, t: [...sl.t], x: [...sl.x] });
    }
    return out;
  }

  _renderKommeGaa(key) {
    const ent = (this._config.kommegaa || {})[key];
    const st = ent && this._st(ent);
    if (!st || ["unknown", "unavailable"].includes(st.state)) return "";
    const a = st.attributes;
    if (a.updated && a.updated.slice(0, 10) !== ymd(new Date())) {
      const h = new Date().getHours();
      return h >= 8 && h < 18 && new Date().getDay() % 6 ? `<div class="kgpill stalepill"><ha-icon icon="mdi:clock-alert-outline"></ha-icon><span>Komme/gå: ${esc(this._staleTxt(a.updated, 0))}</span></div>` : "";
    }
    const t = (x) => (x ? this._hm2(x) : "");
    const where = this._schoolSt(key) ? "skole" : "institution";
    let icon = "mdi:account-clock-outline";
    let txt = esc(st.state);
    const code = a.status_code;
    if (code === 3 || code === 7 || code === 5) {
      icon = "mdi:account-check-outline";
      txt = `Kommet${a.check_in ? ` kl. ${t(a.check_in)}` : ""}`;
    } else if (code === 8) {
      icon = "mdi:home-account";
      txt = `Gået${a.check_out ? ` kl. ${t(a.check_out)}` : ""}`;
    } else if (code === 1) {
      icon = "mdi:thermometer";
      txt = "Meldt syg i dag";
    } else if (code === 0) {
      txt = `Ikke kommet${a.planned_in ? ` · forventes ${t(a.planned_in)}` : ""}`;
    } else if (code === 4) icon = "mdi:bus-school";
    const pick = code !== 8 && code !== 1 && (a.planned_out || a.exit_with) ? ` · hentes${a.planned_out ? ` ${t(a.planned_out)}` : ""}${a.exit_with ? ` af ${esc(a.exit_with)}` : ""}` : "";
    return `<div class="kgpill k${code}" title="Komme/gå fra Aula (${where})"><ha-icon icon="${icon}"></ha-icon><span>${txt}${pick}</span></div>`;
  }

  _renderSchool(key) {
    const st = this._schoolSt(key);
    if (!st) return "";
    const now = new Date();
    let day = startOfDay(now);
    let blocks = this._schoolBlocks(key, day);
    if (!blocks.length || blocks[blocks.length - 1].e <= `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`) {
      blocks = [];
      for (let i = 1; i <= 7 && !blocks.length; i++) {
        day = addDays(startOfDay(now), i);
        blocks = this._schoolBlocks(key, day);
      }
    }
    const isToday = sameDay(day, now);
    const label = isToday ? "I dag" : sameDay(day, addDays(now, 1)) ? "I morgen" : cap(DAY_LONG[day.getDay()]);
    const a = st.attributes;
    const warn = a.status && a.status !== "ok" ? `<div class="skwarn"><ha-icon icon="mdi:alert-outline"></ha-icon>${esc(a.message || "Skemaet kunne ikke opdateres.")}</div>` : "";
    const nowHM = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const xTxt = { cancelled: "aflyst", substitute: "vikar" };
    const rows = blocks
      .map((b) => {
        const cur = isToday && b.s <= nowHM && nowHM < b.e;
        const past = isToday && b.e <= nowHM;
        const cancel = b.x.includes("cancelled");
        const tag = b.x.map((x) => xTxt[x] || x).filter((v, i, arr) => arr.indexOf(v) === i);
        return `<div class="skrow ${cur ? "cur" : ""} ${past ? "past" : ""} ${cancel ? "cancel" : ""}"><span class="skt">${this._hm2(b.s)}–${this._hm2(b.e)}</span><span class="skn">${esc(b.t.join(" · "))}</span>${tag.length ? `<span class="tag">${esc(tag.join(", "))}</span>` : ""}</div>`;
      })
      .join("");
    return `<div class="card skcard"><div class="chead"><h2>Skema</h2><span class="sub">${label}${blocks.length ? ` · fri ${this._hm2(blocks[blocks.length - 1].e)}` : ""}</span></div>${warn}${rows || `<div class="empty">Ingen timer den næste uge.</div>`}</div>`;
  }

  // Skema for de næste 3 skoledage, som kolonner.
  // Små chips til forsidens I dag: S ✓ 7.38 / G ⌂ 14.02
  _renderKgChips() {
    const cfg = this._config.kommegaa || {};
    const today = ymd(new Date());
    return this._config.people
      .filter((p) => cfg[p.key])
      .map((p) => {
        const st = this._st(cfg[p.key]);
        if (!st || ["unknown", "unavailable"].includes(st.state)) return "";
        const a = st.attributes;
        if (a.updated && a.updated.slice(0, 10) !== today) return "";
        const c = a.status_code;
        let icon = "mdi:clock-outline", t = "", cls = "wait";
        if (c === 3 || c === 5 || c === 7 || c === 4 || c === 6) { icon = "mdi:check-circle"; t = a.check_in ? this._hm2(a.check_in) : ""; cls = "in"; }
        else if (c === 8) { icon = "mdi:home"; t = a.check_out ? this._hm2(a.check_out) : ""; cls = "out"; }
        else if (c === 1) { icon = "mdi:thermometer"; t = "Syg"; cls = "sick"; }
        else if (c === 2) { icon = "mdi:beach"; t = "Fri"; cls = "out"; }
        else if (a.planned_in) t = this._hm2(a.planned_in);
        const what = { in: "Kommet", out: "Gået", sick: "Syg", wait: "Ikke kommet" }[cls];
        return `<span class="kgchip ${cls}" style="--c:${p.color}" title="${esc(p.name)}: ${what}${t && cls !== "sick" ? ` ${t}` : ""}"><b>${esc(p.key)}</b><ha-icon icon="${icon}"></ha-icon>${esc(t)}</span>`;
      })
      .join("");
  }

  _renderSchool3(key) {
    const st = this._schoolSt(key);
    if (!st) return "";
    const now = new Date();
    const nowHM = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const days = [];
    for (let i = 0; i <= 14 && days.length < 3; i++) {
      const day = addDays(startOfDay(now), i);
      const blocks = this._schoolBlocks(key, day);
      if (!blocks.length) continue;
      if (i === 0 && blocks[blocks.length - 1].e <= nowHM) continue;
      days.push({ day, blocks });
    }
    const a = st.attributes;
    const warn = a.status && a.status !== "ok" ? `<div class="skwarn"><ha-icon icon="mdi:alert-outline"></ha-icon>${esc(a.message || "Skemaet kunne ikke opdateres.")}</div>` : "";
    const xTxt = { cancelled: "aflyst", substitute: "vikar" };
    const sel = Math.min(this._sk3Day || 0, Math.max(0, days.length - 1));
    const lbl = (day) => (sameDay(day, now) ? "I dag" : sameDay(day, addDays(now, 1)) ? "I morgen" : `${cap(DAY_LONG[day.getDay()])} ${day.getDate()}.`);
    const tabs = days.length > 1 ? `<div class="sk3tabs">${days.map(({ day }, i) => `<button class="sk3tab ${i === sel ? "on" : ""}" data-sk3d="${i}">${lbl(day)}</button>`).join("")}</div>` : "";
    const cols = days
      .map(({ day, blocks }, di) => {
        const isToday = sameDay(day, now);
        const label = isToday ? "I dag" : sameDay(day, addDays(now, 1)) ? "I morgen" : `${cap(DAY_LONG[day.getDay()])} ${day.getDate()}.`;
        const rows = blocks
          .map((b) => {
            const cur = isToday && b.s <= nowHM && nowHM < b.e;
            const past = isToday && b.e <= nowHM;
            const tag = b.x.map((x) => xTxt[x] || x).filter((v, i, arr) => arr.indexOf(v) === i);
            return `<div class="sk3r ${cur ? "cur" : ""} ${past ? "past" : ""} ${b.x.includes("cancelled") ? "cancel" : ""}"><span>${this._hm2(b.s)}</span><b>${esc(b.t.join(" · "))}${tag.length ? ` <i>${esc(tag.join(", "))}</i>` : ""}</b></div>`;
          })
          .join("");
        return `<div class="sk3c ${di === sel ? "sel" : ""}"><div class="sk3h ${isToday ? "today" : ""}">${label}</div>${rows}<div class="sk3f">Fri kl. ${this._hm2(blocks[blocks.length - 1].e)}</div></div>`;
      })
      .join("");
    return `<div class="card grow sk3card"><div class="chead"><h2>Skoleskema</h2>${this._staleTag(a.updated || st.last_updated, 3)}</div>${warn}${cols ? `${tabs}<div class="sk3">${cols}</div>` : `<div class="empty">Ingen timer de næste to uger.</div>`}</div>`;
  }

  // I dag-boksen øverst i "Mine næste 30 dage".
  _renderTodayBox(today, key, now) {
    return `<div class="tbox"><div class="tbhead">I dag · ${DAY_LONG[now.getDay()]}</div>
      ${this._renderKommeGaa(key)}${this._renderPresence(now, key)}${this._renderMoodBtn(key)}
      <div class="mylist">${this._renderMyToday(today, key)}</div></div>`;
  }

  // Tjek ind-knap i toppen ved uret.
  _renderCiHead(key) {
    const c = this._ciCfg();
    if (!c || !this._ciP(key) || c.daily_checkin === false) return "";
    const raw = this._ciRaw(key);
    const inToday = raw.last === ymd(new Date());
    const streak = this._ciStreak(key);
    const st = streak ? `${streak} ${streak === 1 ? "dag" : "dage"} i træk` : "";
    return inToday
      ? `<button class="hci done" data-cin><ha-icon icon="mdi:check-circle"></ha-icon><span>Tjekket ind<small>kl. ${esc(raw.at || "")}${st ? ` · ${st}` : ""}</small></span></button>`
      : `<button class="hci" data-cin><ha-icon icon="mdi:check"></ha-icon><span>Tjek ind<small>+${Number(c.checkin_points ?? 1)}${st ? ` · ${st}` : ""}</small></span></button>`;
  }

  // Kort udgave af Belønninger; hele listen åbnes som popup.
  _renderRewardsMini(key) {
    const list = this._ciRewards();
    const c = this._ciCfg() || {};
    if (!list.length && !c.shared_reward) return "";
    const bal = this._ciPoints(key) || 0;
    const ready = list.filter((rw) => bal >= rw.points).length;
    const next = list.filter((rw) => bal < rw.points).sort((a, b) => a.points - b.points)[0];
    const week = this._ciWeek(key);
    const goal = Number(c.week_goal || 0);
    const wk = goal && week != null
      ? `<div class="rwweek"><span>Ugens point</span><b>${week} <small>/ ${goal}</small></b><div class="cibar"><i style="width:${Math.min(100, Math.round((week / goal) * 100))}%"></i></div></div>`
      : "";
    const txt = ready ? `${ready} ${ready === 1 ? "belønning" : "belønninger"} klar` : next ? `${next.points - bal} point til ${esc(next.name.charAt(0).toLowerCase() + next.name.slice(1))}` : "Se belønninger";
    return `<div class="card rwmini wclick" data-rwopen role="button" tabindex="0" aria-label="Se belønninger"><div class="chead"><h2>Belønninger</h2><span class="sub"><ha-icon icon="mdi:piggy-bank-outline"></ha-icon> ${bal} point</span></div>${wk}
      <div class="rwopen ${ready ? "ok" : ""}"><ha-icon icon="mdi:gift-outline"></ha-icon><span>${txt}</span></div></div>`;
  }

  _ciChoresBtn(key) {
    const c = this._ciCfg();
    const tasks = this._ciTasks(key);
    if (!c || !this._ciP(key) || !tasks.length || c.wizard === false) return "";
    const done = this._ciDone(key);
    return `<button class="cichores" data-cichores><ha-icon icon="mdi:format-list-checks"></ha-icon><span>Mine pligter</span><b>${[...done].filter((id) => tasks.some((t) => t.id === id)).length} af ${tasks.length}</b><ha-icon icon="mdi:chevron-right"></ha-icon></button>`;
  }

  _renderPersonMain(pageP, today, now) {
    const key = pageP.key;
    const ci = !!this._ciP(key);
    const school = !!this._schoolSt(key);
    const weather = `<div class="card wclick wsmall" data-openweather role="button" tabindex="0" aria-label="Åbn vejret">
              ${this._renderWeather()}
            </div>`;
    const adult = !school && !ci;
    const upcoming = `<div class="card grow">
              <div class="chead"><h2>Mine næste ${this._config.days_ahead} dage</h2><button class="mini" data-opencal data-calperson="${esc(key)}">Kalender ›</button></div>
              ${this._renderMessage()}
              ${adult ? "" : this._renderTodayBox(today, key, now)}
              <div class="upcoming">${this._renderUpcoming(today, key)}</div>
            </div>`;
    const left = school
      ? `${weather}${this._renderSchool3(key)}${ci ? this._renderRewardsMini(key) : ""}`
      : ci
      ? `${weather}${this._renderRewards(key)}`
      : `${weather}<div class="card grow"><div class="chead"><h2>Mine aftaler i dag</h2></div>${this._renderTodayBox(today, key, now)}</div>`;
    const mid = `${upcoming}${this._renderFacts()}`;
    const mine = this._renderChores(key) || `<div class="card placeholder"><div class="chead"><h2>Mine opgaver</h2></div><div class="empty">Kommer, når Donetick er sat op.</div></div>`;
    const ciOld = ci && (this._ciCfg() || {}).wizard === false ? this._renderCheckin(key) : "";
    return `
          <section class="col">${left}</section>
          <section class="col">${mid}</section>
          <section class="col pright">${mine}${this._renderChores(null, key)}${ciOld}</section>`;
  }

  _factsOn() {
    return !!this._config.facts;
  }

  _factsToday() {
    const n = Math.floor((startOfDay(new Date()) - new Date(2026, 0, 1)) / 86400000);
    const len = FACTS.length;
    return [0, 1, 2].map((k) => FACTS[(((n * 3 + k) * 7) % len + len) % len]);
  }

  _renderFacts() {
    if (!this._factsOn()) return "";
    const fs = this._factsToday();
    const i = (this._factI || 0) % fs.length;
    const [cat, txt] = fs[i];
    return `<div class="card fcard" data-factnext role="button" tabindex="0" aria-label="Næste fakta">
      <div class="chead"><h2>Godt at vide</h2><span class="sub">3 nye hver dag</span></div>
      <div class="fbody"><span class="fico"><ha-icon icon="mdi:lightbulb-on-outline"></ha-icon></span><div><div class="fcat">${esc(cat)}</div><div class="ftxt">${esc(txt)}</div></div></div>
      <div class="fdots">${fs.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("")}</div>
    </div>`;
  }

  _renderMoodBtn(key) {
    if (!this._ciP(key) || (this._ciCfg() || {}).wizard === false) return "";
    const r = this._ciRaw(key);
    const m = this._ciMoodParse(r.mood);
    const qs = this._ciMoodQs();
    if (r.last === ymd(new Date()) && m.set && !m.hide && m.v.some((x) => x)) {
      const face = m.v[0] ? qs[0].opts[m.v[0] - 1] : null;
      const lbl = ["Humør", "Travlhed", "Overskud"];
      const parts = m.v
        .map((v, k) => (v && qs[k] ? `<span class="moodpart"><ha-icon icon="${qs[k].opts[v - 1][0]}"></ha-icon><span><em>${esc(qs[k].short || lbl[k] || "")}</em>${esc(qs[k].opts[v - 1][1])}</span></span>` : ""))
        .join("");
      return `<button class="moodbtn set" data-cimood><span class="moodwrap"><small>Sådan har jeg det</small><span class="moodparts">${parts}</span></span></button>`;
    }
    return `<button class="moodbtn" data-cimood><ha-icon icon="mdi:emoticon-outline"></ha-icon><span>Sådan har jeg det</span></button>`;
  }

  _renderMyToday(today, key) {
    const evs = this._onDay(today).filter((e) => e.kind === "event" && (e.people.includes(key) || e.people.length === 0));
    if (!evs.length) return `<div class="empty">Ingen aftaler i dag.</div>`;
    return evs
      .map(
        (e) => `<div class="myitem ${e.people.length === 0 ? "shared" : ""}">
          <div class="mytime">${esc(this._timeLabel(e, today))}</div>
          <div class="mytitle">${this._infoIc(e)}${esc(e.title)}${e.people.length === 0 && !e.info ? ' <span class="tag">fælles</span>' : ""}</div>
        </div>`
      )
      .join("");
  }

  _renderWork(today) {
    const w = this._config.work;
    if (!w || !w.people) return "";
    const keys = Object.keys(w.people);
    const ppl = this._config.people.filter((p) => keys.includes(p.key));
    if (!ppl.length) return "";
    const n = w.days || 7;
    const days = Array.from({ length: n }, (_, i) => addDays(today, i));
    const kindOf = (e) => (/nat/i.test(e.title) ? "night" : /aften/i.test(e.title) ? "eve" : "day");
    const icon = { day: "mdi:white-balance-sunny", eve: "mdi:weather-sunset-down", night: "mdi:weather-night" };
    const short = (d) => (d.getMinutes() ? `${d.getHours()}.${String(d.getMinutes()).padStart(2, "0")}` : String(d.getHours()));
    const head = days.map((d, i) => `<div class="wkh ${i === 0 ? "cur" : ""}">${i === 0 ? "I dag" : DAY_SHORT[d.getDay()]}</div>`).join("");
    const rows = ppl
      .map((p) => {
        const cells = days
          .map((d, i) => {
            const shifts = this._events.filter((e) => e.kind === "work" && e.people.includes(p.key) && sameDay(e.start, d));
            if (!shifts.length) return `<div class="wkc off ${i === 0 ? "cur" : ""}">Fri</div>`;
            return `<div class="wkc ${kindOf(shifts[0])} ${i === 0 ? "cur" : ""}" title="${esc(shifts.map((e) => e.title).join(", "))}">${shifts
              .map((e) => `<ha-icon icon="${icon[kindOf(e)]}"></ha-icon>${e.allDay ? "<small>Hele dagen</small>" : `<small>${short(e.start)}</small><small>–${short(e.end)}</small>`}`)
              .join("")}</div>`;
          })
          .join("");
        return `<div class="wkname" style="--nc:${p.color};color:var(--nc)">${esc(p.name)}</div>${cells}`;
      })
      .join("");
    return `<div class="card workcard">
        <div class="chead"><h2>${esc(w.title || "Arbejde")}</h2></div>
        <div class="wkgrid" style="--n:${n}"><div></div>${head}${rows}</div>
      </div>`;
  }

  _renderUpcoming(today, person) {
    const from = addDays(today, 1);
    const to = addDays(today, (this._config.days_ahead || 30) + 1);
    const hideWork = this._config.work && this._config.work.hide_in_lists !== false;
    let list = this._oneHol(this._events.filter((e) => e.kind !== "presence" && !(hideWork && e.kind === "work" && !person) && e.start >= from && e.start < to));
    if (person) list = list.filter((e) => e.people.includes(person) || (e.kind !== "event" && e.kind !== "work") || e.people.length === 0);
    if (!list.length) return `<div class="empty">Ingen aftaler de næste ${this._config.days_ahead} dage.</div>`;
    let html = "";
    let lastWeek = null;
    let lastDay = null;
    for (const e of list) {
      const w = isoWeek(e.start);
      if (w !== lastWeek) {
        html += `<div class="week">uge ${w}</div>`;
        lastWeek = w;
        lastDay = null;
      }
      const d = startOfDay(e.start);
      const showDay = !lastDay || !sameDay(lastDay, d);
      lastDay = d;
      const special = e.kind === "birthday" || e.kind === "holiday";
      const multi = !sameDay(e.start, new Date(e.end.getTime() - 1));
      let time;
      if (e.allDay && !multi) time = special ? "" : "Hele dagen";
      else if (e.allDay) {
        const last = new Date(e.end.getTime() - 1);
        time = `til ${DAY_SHORT[last.getDay()].toLowerCase()} ${last.getDate()}.`;
      } else if (multi) time = `fra ${hm(e.start)}`;
      else time = `${hm(e.start)}–${hm(e.end)}`;
      html += `<div class="uitem ${special ? "special " + e.kind : ""}">
        <div class="uday">${showDay ? `${DAY_SHORT[d.getDay()]} ${d.getDate()}.` : ""}</div>
        <div class="utitle">${special ? '<ha-icon icon="' + (e.kind === "birthday" ? "mdi:cake-variant" : "mdi:flag-variant") + '"></ha-icon>' : ""}${this._infoIc(e)}${esc(e.title)}${person && !special && !e.info && e.people.length === 0 ? ' <span class="tag">fælles</span>' : ""}</div>
        <div class="utime">${esc(time)}</div>
        <div class="ubadges">${person ? "" : this._badges(e)}</div>
      </div>`;
    }
    return html;
  }

  _renderWeather(sky) {
    const s = this._hass && this._hass.states[this._config.weather];
    if (!s) return `<div class="empty">Vejret er ikke tilgængeligt.</div>`;
    const a = s.attributes;
    const unitWind = a.wind_speed_unit || "";
    let wind = a.wind_speed;
    let windUnit = unitWind;
    if (wind != null && unitWind === "km/h") {
      wind = Math.round((wind / 3.6) * 10) / 10;
      windUnit = "m/s";
    }
    const days = (this._forecast || []).slice(1, 4);
    const today = (this._forecast || [])[0];
    const art = sky ? skyArt(s.state, this._dark()) : "";
    return `<div class="wrow"><div class="wnow">
        ${art ? `<span class="wart">${art}</span>` : `<ha-icon class="wicon" icon="${WEATHER_ICON[s.state] || "mdi:weather-cloudy"}"></ha-icon>`}
        <div class="wtemp">${a.temperature != null ? Math.round(a.temperature) : "–"}°</div>
        <div class="wdesc">
          <div class="wtxt">${esc(WEATHER_TEXT[s.state] || s.state)}</div>
          ${today ? `<div class="wsub">${Math.round(today.temperature)}° / ${Math.round(today.templow)}°${today.precipitation ? ` · ${String(today.precipitation).replace(".", ",")} mm` : ""}</div>` : ""}
          ${wind != null ? `<div class="wsub">Vind ${String(wind).replace(".", ",")} ${esc(windUnit)}</div>` : ""}
        </div>
      </div>
      <div class="wdays">${days
        .map((f) => {
          const d = new Date(f.datetime);
          return `<div class="wday">
            <div class="wdn">${DAY_SHORT[d.getDay()]}</div>
            <ha-icon icon="${WEATHER_ICON[f.condition] || "mdi:weather-cloudy"}"></ha-icon>
            <div class="wdt">${Math.round(f.temperature)}° / ${Math.round(f.templow)}°</div>
          </div>`;
        })
        .join("")}</div></div>`;
  }

  // Vind i m/s uanset enhed fra integrationen.
  _wMs(v, unit) {
    if (v == null || isNaN(v)) return null;
    if (unit === "km/h") return v / 3.6;
    if (unit === "mph") return v * 0.44704;
    if (unit === "kn") return v * 0.514444;
    return Number(v);
  }

  _wDir(b) {
    if (b == null || isNaN(b)) return "";
    return ["N", "NØ", "Ø", "SØ", "S", "SV", "V", "NV"][Math.round(((b % 360) + 360) % 360 / 45) % 8];
  }

  // Føles som: vindafkøling (DMI/NOAA-formel) ved højst 10 °C og vind over 4,8 km/t, ellers lufttemperaturen.
  _wFeels(t, ms) {
    if (t == null || ms == null) return null;
    const kmh = ms * 3.6;
    if (t > 10 || kmh <= 4.8) return t;
    const v = Math.pow(kmh, 0.16);
    return 13.12 + 0.6215 * t - 11.37 * v + 0.3965 * t * v;
  }

  _renderWeatherPage() {
    const s = this._hass && this._hass.states[this._config.weather];
    if (!s) return `<div class="card"><div class="empty">Vejret er ikke tilgængeligt.</div></div>`;
    const a = s.attributes;
    const wu = a.wind_speed_unit || "m/s";
    const ms = this._wMs(a.wind_speed, wu);
    const gust = this._wMs(a.wind_gust_speed, wu);
    const feels = this._wFeels(a.temperature, ms);
    const daily = this._forecast || [];
    const today = daily[0];
    const now = new Date();
    const sun = this._hass.states["sun.sun"];
    const sa = sun ? sun.attributes : {};
    const r1 = (v) => (v == null || isNaN(v) ? "–" : String(Math.round(v * 10) / 10).replace(".", ","));
    const fact = (icon, label, val) => `<div class="wfact"><ha-icon icon="${icon}"></ha-icon><span>${label}</span><b>${val}</b></div>`;
    const sunT = (iso) => (iso ? hm(new Date(iso)) : "–");
    // Dagens nedbør = resten af døgnet fra timeprognosen, ellers dagsprognosen.
    const hourly = (this._hourly || []).filter((h) => new Date(h.datetime) >= addDays(startOfDay(now), 0) && new Date(h.datetime) > new Date(now.getTime() - 3600000));
    const hours = hourly.slice(0, 24);

    const facts = [
      fact("mdi:thermometer", "Føles som", feels != null ? `${Math.round(feels)}°` : "–"),
      fact("mdi:weather-windy", "Vind", ms != null ? `${r1(ms)} m/s ${this._wDir(a.wind_bearing)}` : "–"),
      fact("mdi:weather-windy-variant", "Vindstød", gust != null ? `${r1(gust)} m/s` : "–"),
      fact("mdi:water", "Nedbør i dag", today && today.precipitation != null ? `${r1(today.precipitation)} mm` : "–"),
      fact("mdi:water-percent", "Luftfugtighed", a.humidity != null ? `${Math.round(a.humidity)} %` : "–"),
      fact("mdi:weather-sunny-alert", "UV-indeks", a.uv_index != null ? r1(a.uv_index) : "–"),
      fact("mdi:weather-sunset-up", "Solopgang", sunT(sa.next_rising)),
      fact("mdi:weather-sunset-down", "Solnedgang", sunT(sa.next_setting)),
    ].join("");

    const nowCard = `<div class="card wbig">
        <div class="chead"><h2>Lige nu</h2><span class="sub">${DAY_LONG[now.getDay()]} kl. ${hm(now)}</span></div>
        <div class="wbnow">
          <ha-icon class="wbicon" icon="${WEATHER_ICON[s.state] || "mdi:weather-cloudy"}"></ha-icon>
          <div>
            <div class="wbtemp">${a.temperature != null ? Math.round(a.temperature) : "–"}°</div>
            <div class="wbtxt">${esc(WEATHER_TEXT[s.state] || s.state)}${today ? ` · ${Math.round(today.temperature)}° / ${Math.round(today.templow)}°` : ""}</div>
          </div>
        </div>
        <div class="wfacts">${facts}</div>
        <div class="foot">Data fra ${esc((a.attribution || "vejrtjenesten").replace(/^Weather forecast from /i, "").replace(/, delivered by.*$/i, ""))}. "Føles som" er beregnet ud fra temperatur og vind.</div>
      </div>`;

    // Timeprognose: temperaturkurve + nedbørssøjler.
    let hourCard;
    if (!hours.length) {
      hourCard = `<div class="card"><div class="chead"><h2>De næste timer</h2></div><div class="empty">${this._hourlyFailed ? "Timeprognosen er ikke tilgængelig." : "Henter timeprognose…"}</div></div>`;
    } else {
      const fon = this._fon(), W = fon ? 324 : 960, H = fon ? 165 : 200, padT = 34, padB = 58, n = hours.length, step = W / n;
      const temps = hours.map((h) => h.temperature);
      const mn = Math.min(...temps), mx = Math.max(...temps);
      const span = Math.max(mx - mn, 4);
      const y = (t) => padT + (H - padT - padB) * (1 - (t - mn) / span);
      const maxP = Math.max(2, ...hours.map((h) => h.precipitation || 0));
      const pts = hours.map((h, i) => `${(i + 0.5) * step},${y(h.temperature)}`).join(" ");
      const cols = hours
        .map((h, i) => {
          const d = new Date(h.datetime);
          const cx = (i + 0.5) * step;
          const pr = h.precipitation || 0;
          const ph = (pr / maxP) * 46;
          const lbl = (fon ? i % 3 === 1 : i % 2 === 0);
          return `${pr > 0 ? `<rect class="wpbar" x="${cx - step * 0.32}" y="${H - 22 - ph}" width="${step * 0.64}" height="${ph}" rx="3"></rect>` : ""}
            ${lbl ? `<text class="wtl" x="${cx}" y="${y(h.temperature) - 10}" text-anchor="middle">${Math.round(h.temperature)}°</text>` : ""}
            <circle class="wdot" cx="${cx}" cy="${y(h.temperature)}" r="3.5"></circle>
            ${lbl ? `<text class="whl" x="${cx}" y="${H - 4}" text-anchor="middle">${d.getHours() === 0 ? DAY_SHORT[d.getDay()] : String(d.getHours()).padStart(2, "0")}</text>` : ""}`;
        })
        .join("");
      const rainH = hours.filter((h) => (h.precipitation || 0) >= 0.1);
      const firstRain = rainH[0] ? new Date(rainH[0].datetime) : null;
      const rainTxt = !rainH.length
        ? "Ingen nedbør de næste 24 timer."
        : firstRain <= now || firstRain - now < 3600000
        ? `Nedbør nu · ${r1(rainH.reduce((x, h) => x + (h.precipitation || 0), 0))} mm i alt de næste 24 timer.`
        : `Nedbør fra kl. ${hm(firstRain)} · ${r1(rainH.reduce((x, h) => x + (h.precipitation || 0), 0))} mm i alt de næste 24 timer.`;
      const icons = hours
        .map((h, i) => ((fon ? i % 3 === 1 : i % 2 === 0) ? `<div class="whi" style="left:${((i + 0.5) / n) * 100}%"><ha-icon icon="${WEATHER_ICON[h.condition] || "mdi:weather-cloudy"}"></ha-icon><small>${h.wind_speed != null ? r1(this._wMs(h.wind_speed, wu)) : ""}</small></div>` : ""))
        .join("");
      hourCard = `<div class="card whours">
          <div class="chead"><h2>De næste 24 timer</h2><span class="sub">${rainTxt}</span></div>
          <div class="whicons">${icons}</div>
          <svg class="wchart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Temperatur og nedbør de næste 24 timer">
            <polyline class="wline" points="${pts}"></polyline>${cols}
          </svg>
          <div class="wlegend"><span><i class="lt"></i>Temperatur</span><span><i class="lp"></i>Nedbør (mm)</span><span>Tal under ikoner: vind m/s</span></div>
        </div>`;
    }

    // Dagsprognose: 7 dage med temperaturspænd som bjælke.
    const days = daily.slice(0, 7);
    let dayCard = "";
    if (days.length) {
      const lo = Math.min(...days.map((d) => d.templow ?? d.temperature));
      const hi = Math.max(...days.map((d) => d.temperature));
      const sp = Math.max(hi - lo, 1);
      dayCard = `<div class="card wweek"><div class="chead"><h2>Næste ${days.length} dage</h2></div>${days
        .map((f, i) => {
          const d = new Date(f.datetime);
          const tl = f.templow ?? f.temperature;
          const dms = this._wMs(f.wind_speed, wu);
          return `<div class="wrow">
            <b>${i === 0 ? "I dag" : cap(DAY_LONG[d.getDay()])}</b>
            <ha-icon icon="${WEATHER_ICON[f.condition] || "mdi:weather-cloudy"}"></ha-icon>
            <span class="wlo">${Math.round(tl)}°</span>
            <span class="wrange"><i style="left:${((tl - lo) / sp) * 100}%;right:${100 - ((f.temperature - lo) / sp) * 100}%"></i></span>
            <span class="whi2">${Math.round(f.temperature)}°</span>
            <span class="wpr">${f.precipitation ? `${r1(f.precipitation)} mm` : ""}</span>
            <span class="wws">${dms != null ? `${r1(dms)} m/s` : ""}</span>
          </div>`;
        })
        .join("")}</div>`;
    }
    return `<section class="col">${nowCard}</section><section class="col">${hourCard}${dayCard}</section>`;
  }

  _whenLabel(d, withTime) {
    const t = withTime && (d.getHours() || d.getMinutes()) ? ` kl. ${hm(d)}` : "";
    return `${DAY_SHORT[d.getDay()].toLowerCase()}. ${d.getDate()}. ${MONTH_SHORT[d.getMonth()]}${t}`;
  }

  _renderPresence(now, person) {
    const pres = this._events.filter((e) => e.kind === "presence" && (!person || e.people.includes(person)));
    if (!pres.length) return "";
    const names = (e) => {
      const n = e.people.map((k) => this._person(k)?.name).filter(Boolean);
      return n.length > 1 ? n.slice(0, -1).join(", ") + " og " + n[n.length - 1] : n[0] || e.title;
    };
    const active = pres.find((e) => e.start <= now && e.end > now);
    if (active) {
      const end = active.allDay ? new Date(active.end.getTime() - 1) : active.end;
      return `<div class="presence"><ha-icon icon="mdi:home-heart"></ha-icon><span><b>${esc(names(active))}</b> er hjemme · til ${esc(this._whenLabel(end, !active.allDay))}</span></div>`;
    }
    const next = pres.find((e) => e.start > now);
    if (next)
      return `<div class="presence away"><ha-icon icon="mdi:home-clock-outline"></ha-icon><span><b>${esc(names(next))}</b> kommer ${esc(this._whenLabel(next.start, !next.allDay))}</span></div>`;
    return "";
  }

  _quoteCfg() {
    const q = this._config.quote;
    if (!q) return null;
    return q === true ? {} : q;
  }

  _quoteOf(day) {
    const q = this._quoteCfg();
    if (!q) return "";
    const list = [...(q.replace ? [] : QUOTES), ...(q.extra || [])];
    if (!list.length) return "";
    const n = Math.floor((startOfDay(day) - new Date(2026, 0, 1)) / 86400000);
    // Spredt rækkefølge, så to dage i træk ikke ligner hinanden.
    return list[(((n * 37) % list.length) + list.length) % list.length];
  }

  _renderQuote() {
    const txt = this._quoteOf(new Date());
    if (!txt) return "";
    return `<div class="quote"><ha-icon icon="mdi:format-quote-open"></ha-icon><div><div class="eyebrow">${esc(this._quoteCfg().title || "Dagens citat")}</div><div class="qtxt">${esc(txt)}</div></div></div>`;
  }

  _msgText() {
    const s = this._hass && this._hass.states[this._config.message];
    return s && !["", "unknown", "unavailable"].includes(s.state) ? s.state : "";
  }

  _renderMessage(editable) {
    if (!this._hass || !this._hass.states[this._config.message]) return "";
    const txt = this._msgText();
    if (!txt) return editable ? `<button class="msgadd" data-msgedit><ha-icon icon="mdi:pencil-outline"></ha-icon>Skriv en besked til alle</button>` : "";
    return `<div class="card msg ${editable ? "msgedit" : ""}" ${editable ? `data-msgedit role="button" tabindex="0" aria-label="Ret besked til alle"` : ""}>
      <ha-icon icon="mdi:heart-outline"></ha-icon>
      <div><div class="eyebrow">Besked til alle</div><div class="msgtxt">${esc(txt)}</div></div>
    </div>`;
  }

  _renderMsgEdit() {
    const max = Number((this._hass.states[this._config.message]?.attributes || {}).max || 255);
    const v = this._msgDraft ?? this._msgText();
    return `<div class="overlay" data-msgclose><div class="modal msgmodal" role="dialog" aria-modal="true" aria-label="Besked til alle">
      <h2>Besked til alle</h2>
      <textarea id="msginput" maxlength="${max}" rows="3" placeholder="Fx: Vi spiser hos farmor i aften kl. 18.">${esc(v)}</textarea>
      <div class="msgcount"><span data-msgcount>${v.length}</span> / ${max}</div>
      <div class="msgbtns">
        ${this._msgText() ? `<button class="soft big" data-msgclear>Slet besked</button>` : ""}
        <span></span>
        <button class="soft big" data-msgcancel>Annullér</button>
        <button class="bdark big" data-msgsave>Gem</button>
      </div>
    </div></div>`;
  }

  async _msgSet(value) {
    try {
      await this._hass.callService("input_text", "set_value", { entity_id: this._config.message, value });
    } catch (e) {
      console.warn("Familietavle: besked", e);
    }
    this._msgOpen = false;
    this._msgDraft = null;
    this._render();
  }

  _bindMsg(focus) {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-msgedit]").forEach((b) => {
      const go = () => { this._msgOpen = true; this._msgDraft = null; this._render(); const t = this.shadowRoot.getElementById("msginput"); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } };
      b.addEventListener("click", go);
      b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    if (!this._msgOpen) return;
    const ov = root.querySelector("[data-msgclose]");
    const t = root.getElementById("msginput");
    const close = () => { this._msgOpen = false; this._msgDraft = null; this._render(); };
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    root.querySelector("[data-msgcancel]").addEventListener("click", close);
    root.querySelector("[data-msgsave]").addEventListener("click", () => this._msgSet(t.value.replace(/\s+/g, " ").trim()));
    const clr = root.querySelector("[data-msgclear]");
    if (clr) clr.addEventListener("click", () => this._msgSet(""));
    t.addEventListener("input", () => { this._msgDraft = t.value; root.querySelector("[data-msgcount]").textContent = t.value.length; });
    t.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); this._msgSet(t.value.replace(/\s+/g, " ").trim()); } if (e.key === "Escape") close(); });
    if (focus) { t.focus(); t.setSelectionRange(focus[0], focus[1]); }
  }

  // at = vælger til det sted på siden, der skal ses med det samme (telefonens bilfelt går til bilens kort).
  _openPage(key, auto, at) {
    if (auto) this._homePage = key;
    const changed = this._page !== key;
    this._page = key;
    this._calWeek = null;
    this._fmOpen = false;
    if (key === "weather") this._subscribeHourly();
    this._armReturn();
    const draw = () => {
      this._render();
      if (changed && !auto) {
        try {
          this.scrollIntoView({ block: "start" });
        } catch (e) {}
        window.scrollTo(0, 0);
        if (at) this.shadowRoot.querySelector(at)?.scrollIntoView({ block: "start" });
      }
    };
    if (changed && !auto && !this._svEl) this._soft(draw);
    else draw();
  }

  // v1.68: sideskift toner over i stedet for at klippe. Browseren blander et billede af den gamle side med den nye,
  // så almindelige opdateringer af tavlen ikke påvirkes. Kan browseren det ikke, skiftes der som før.
  // v1.70.1: den gamle side bliver stående helt dækkende, mens den nye toner frem ovenpå, så der ikke kan opstå et blink
  // imellem dem. Opdateringer fra Home Assistant venter, til skiftet er færdigt (se _render).
  _soft(draw) {
    if (this._softRun) this._softRun.pend = false; // den nye side tegnes alligevel om lidt
    this._softEnd();
    if (this._config.soft === false || !document.startViewTransition || document.hidden || !this.isConnected || matchMedia("(prefers-reduced-motion: reduce)").matches) return draw();
    if (!document.getElementById("ft-soft")) {
      const st = document.createElement("style");
      st.id = "ft-soft";
      st.textContent = `@keyframes ft-soft-in { from { opacity:0; } }
html.ft-soft::view-transition { pointer-events:none; }
html.ft-soft::view-transition-group(root) { animation-duration:.3s; }
html.ft-soft::view-transition-image-pair(root) { isolation:auto; }
html.ft-soft::view-transition-old(root) { animation:none; opacity:1; mix-blend-mode:normal; }
html.ft-soft::view-transition-new(root) { animation:ft-soft-in .3s ease both; mix-blend-mode:normal; }`;
      document.head.appendChild(st);
    }
    const root = document.documentElement;
    const run = (this._softRun = { pend: false });
    const mine = () => this._softRun === run;
    const paint = () => {
      if (!mine()) return draw();
      this._softRun = null; // selve sideskiftet må gerne tegne
      try { draw(); } finally { this._softRun = run; }
    };
    const done = () => mine() && this._softEnd();
    root.classList.add("ft-soft");
    run.timer = setTimeout(done, 3000); // sikkerhed: tavlen må aldrig blive ved med at vente
    try {
      run.vt = document.startViewTransition(paint);
      run.vt.ready.catch(() => {});
      run.vt.finished.then(done, done);
    } catch (e) {
      run.pend = false;
      done();
      draw();
    }
  }

  // Afslutter et igangværende sideskift og tegner det, der kom ind imens.
  _softEnd() {
    const run = this._softRun;
    if (!run) return;
    this._softRun = null;
    clearTimeout(run.timer);
    document.documentElement.classList.remove("ft-soft");
    if (run.vt) run.vt.skipTransition();
    if (run.pend) this._render();
  }

  /* ---------- v1.66: sort pauseskærm med ur og musik ---------- */
  // Slås til pr. skærm i den skjulte skærm-menu eller med ?ft_saver=1 i adressen (gemmes i browseren på den skærm).
  // Ligger uden for kortet, så HA-opdateringer ikke tegner den om. Det tryk, der lukker den, når ikke frem til tavlen.
  _saverOn() {
    try {
      const m = /[?&]ft_saver=([01])/.exec(location.search);
      if (m) localStorage.setItem("ft_saver", m[1]);
      return localStorage.getItem("ft_saver") === "1";
    } catch (e) {
      return false;
    }
  }

  _saverMin() {
    return Number((this._config.screensaver || {}).minutes) || 10;
  }

  // v1.74: om natten lyser pauseskærmen kun med nogle få procent. Returnerer dæmpningen som CSS-opacity, ellers null.
  // Procenten er lysmængde. Skærmens farveskala (sRGB) er ikke lineær, så 2 % lys svarer til opacity 0,15.
  _saverNight(now) {
    const n = (this._config.screensaver || {}).night;
    if (!n) return null;
    const min = (x) => {
      const m = /^(\d{1,2})[:.](\d{2})$/.exec(String(x ?? "").trim());
      return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
    };
    const from = min(n.from), to = min(n.to), t = now.getHours() * 60 + now.getMinutes();
    const nat = from <= to ? t >= from && t < to : t >= from || t < to; // forbi midnat, når "from" er senest
    if (!this._svTest && (isNaN(from) || isNaN(to) || !nat)) return null;
    const pct = Number(n.percent ?? 2);
    const l = Math.min(100, Math.max(0, isNaN(pct) ? 2 : pct)) / 100;
    return l <= 0.0031308 ? 12.92 * l : 1.055 * Math.pow(l, 1 / 2.4) - 0.055;
  }

  _saverBind() {
    this._svLast = Date.now();
    if (this._svAct) return;
    this._svAct = () => (this._svLast = Date.now());
    for (const t of ["pointerdown", "keydown", "wheel"]) window.addEventListener(t, this._svAct, { capture: true, passive: true });
  }

  _saverUnbind() {
    for (const t of ["pointerdown", "keydown", "wheel"]) window.removeEventListener(t, this._svAct, { capture: true });
    this._svAct = null;
    if (this._svEl) this._svEl.remove();
    this._svEl = null;
  }

  _saverTick() {
    if (this._svEl) return this._saverDraw();
    if (this._mParty || !this._saverOn()) return; // Party-skærmen skal blive stående
    if (Date.now() - this._svLast >= this._saverMin() * 60000) this._saverShow();
  }

  _saverShow() {
    if (this._svEl) return;
    this._wishLock();
    this._kbHide();
    // v1.66.1: Inter i den store display-udgave (tæt på iPhones skrift). Hentes under eget navn, for tavlen bruger
    // selv "Inter" til cifre, og ellers ville al tavlens tekst skifte skrift.
    if (!document.getElementById("ft-saver-font")) {
      const st = document.createElement("style");
      st.id = "ft-saver-font";
      document.head.appendChild(st);
      fetch("https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..700&display=swap")
        .then((r) => (r.ok ? r.text() : Promise.reject(new Error(r.status))))
        .then((css) => (st.textContent = css.replace(/font-family:\s*'Inter'/g, "font-family: 'FT Saver'")))
        .catch(() => st.remove()); // uden net: systemets skrift, og nyt forsøg næste gang
    }
    const host = document.createElement("div");
    host.setAttribute("data-familietavle-saver", "");
    const sr = host.attachShadow({ mode: "open" });
    sr.innerHTML = `<style>${SAVER_STYLE}</style><div class="sv" role="button" tabindex="0" aria-label="Pauseskærm. Tryk for at vende tilbage.">
      <div class="in"><div class="t"></div><div class="d"></div><div class="m"></div></div></div>`;
    const close = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (this._svEl !== host) return;
      this._svEl = null;
      this._svTest = false;
      this._svLast = Date.now();
      sv.style.setProperty("--shown", getComputedStyle(sr.querySelector(".in")).opacity); // uret toner ud sammen med det sorte
      sv.classList.remove("on");
      setTimeout(() => host.remove(), 400); // bliver liggende, til trykket er ovre
    };
    const sv = sr.querySelector(".sv");
    sv.addEventListener("click", close);
    sv.addEventListener("keydown", close);
    document.body.appendChild(host);
    this._svEl = host;
    this._saverDraw();
    sv.focus({ preventScroll: true });
    requestAnimationFrame(() => requestAnimationFrame(() => sv.classList.add("on")));
  }

  // Det, der spiller lige nu: ét nummer pr. gruppe, højst to. TV-lyd og andre indgange tæller ikke.
  _saverMusic() {
    const out = [];
    const seen = new Set();
    for (const p of this._musicPlayers()) {
      const lead = this._mGroup(p)[0];
      if (seen.has(lead)) continue;
      const lp = this._musicPlayers().find((x) => x.entity === lead) || p;
      const station = this._saverStation(lp);
      if (station) {
        seen.add(lead);
        out.push({ ...this._drLookup(station), room: this._mName(lp) });
        continue;
      }
      const st = [lead, lp.radio_entity].map((id) => id && this._st(id)).find((x) => x && x.state === "playing" && !this._isInput(x) && (x.attributes.media_title || x.attributes.media_artist));
      if (!st) continue;
      seen.add(lead);
      out.push({ title: st.attributes.media_title || st.attributes.media_artist, artist: st.attributes.media_title ? st.attributes.media_artist || "" : "", room: this._mName(lp) });
    }
    return out.slice(0, 2);
  }

  // v1.67: navnet på den radiostation, HEOS spiller, ellers "". HEOS kan hænge fast i den sidste station, så hvis
  // Music Assistant selv spiller (eller melder en anden kilde end HEOS), er det ikke radio.
  _saverStation(p) {
    const h = this._mHeos(p);
    if (!h || h.state !== "playing" || !h.attributes.source || this._isInput(h)) return "";
    const ma = this._st(p.entity);
    const app = ma && ma !== h && ma.state === "playing" ? ma.attributes.app_id : null;
    if (app != null && h.attributes.media_source_id != null && String(app) !== String(h.attributes.media_source_id)) return "";
    return String(h.attributes.source);
  }

  // v1.74.1: gruppelederens HEOS-data kan hænge (står på "idle", mens gruppen spiller). Hele gruppen spiller det samme,
  // så ellers bruges det første medlem, der spiller.
  _mHeos(p) {
    const own = this._st(p.radio_entity);
    if (own && own.state === "playing") return own;
    const ps = this._musicPlayers();
    return this._mGroup(p).map((id) => this._st((ps.find((x) => x.entity === id) || {}).radio_entity)).find((x) => x && x.state === "playing") || this._mBefore(p) || own;
  }

  // v1.78: er Home Assistant genstartet, mens radioen spillede, melder højttaleren ingen tilstand, og HEOS står på "idle", til nogen
  // trykker start eller stop. Så bruges det, historikken siger lige før genstarten. seen = hvornår det sidst var bekræftet.
  _mBefore(p) {
    const ps = this._musicPlayers();
    for (const id of new Set([p.radio_entity, ...this._mGroup(p).map((e) => (ps.find((x) => x.entity === e) || {}).radio_entity)])) {
      const st = id && this._st(id);
      if (!st || st.state !== "idle" || !st.attributes.source || this._isInput(st)) continue;
      const seen = this._mSeen(id, st);
      if (seen && Date.now() - seen < 8 * 3600000 && !(this._mStopAt(id) > seen)) return { ...st, state: "playing", seen };
    }
    return null;
  }

  _mStopAt(id, set) {
    const k = "ft_radiostop:" + id;
    try {
      if (set) localStorage.setItem(k, String(Date.now()));
      return Number(localStorage.getItem(k)) || 0;
    } catch (e) {
      return 0;
    }
  }

  _mSeen(id, st) {
    const c = (this._mSeenC = this._mSeenC || {}), key = id + "|" + st.last_changed;
    if (key in c) return c[key];
    if (!this._hass || !this._hass.connection || Date.now() - Date.parse(st.last_changed) > 8 * 3600000) return 0;
    c[key] = 0;
    this._hass.connection
      .sendMessagePromise({ type: "history/history_during_period", start_time: new Date(Date.now() - 16 * 3600000).toISOString(), entity_ids: [id, "sun.sun"], minimal_response: false, no_attributes: true, significant_changes_only: true })
      .then((r) => {
        const at = (x) => (x.lc ?? x.lu) * 1000, boots = ((r && r["sun.sun"]) || []).slice(1).map(at); // solen skrives på ny ved hver genstart (kræver minimal_response: false)
        const rows = ((r && r[id]) || []).filter((x) => !["unavailable", "unknown"].includes(x.s));
        for (let i = rows.length - 1; i > 0 && rows[i].s === "idle"; i--) {
          const t = at(rows[i]);
          if (!boots.some((b) => t - b > -5000 && t - b < 120000)) return;
          if (rows[i - 1].s === "playing") { c[key] = t; this._render(); return; }
        }
      })
      .catch(() => setTimeout(() => delete c[key], 60000));
    return 0;
  }

  // Music Assistants udgave af en højttaler kan mangle, mens HEOS stadig når den.
  _mDown(p) {
    const d = (id) => { const s = id && this._st(id); return !s || s.state === "unavailable"; };
    return d(p.entity) && d(p.radio_entity);
  }

  _mVolEnt(id) {
    const p = this._musicPlayers().find((x) => x.entity === id);
    return p && p.radio_entity && (this._st(id)?.state || "unavailable") === "unavailable" ? p.radio_entity : id;
  }

  // Program og aktuelt nummer fra DR. HEOS' egen tekst er lange programbeskrivelser og bruges ikke.
  // Andre stationer har ingen kendt datakilde og vises kun med navn.
  _drLookup(station) {
    const name = station.replace(/\s*\([^)]*\)\s*$/, "");
    const out = { radio: true, title: name, artist: "" };
    if (!/^DR\b/i.test(name)) return out;
    const dr = (this._dr = this._dr || { now: null, tracks: {}, next: {} });
    this._drLoad("now", "schedules/all/now", 60000, (d) => Array.isArray(d) && (dr.now = d));
    const ch = name.replace(/^DR\s+/i, "").toLowerCase();
    const title = (x) => String(x.channel?.title || "").toLowerCase();
    const list = dr.now || [];
    const prog = list.find((x) => title(x) === ch) || list.find((x) => title(x) && ch.startsWith(title(x) + " "));
    const slug = prog?.channel?.slug;
    if (!slug) return out;
    this._drLoad(slug, `indexpoints/live/${encodeURIComponent(slug)}`, 15000, (d) => Array.isArray(d?.items) && (dr.tracks[slug] = d.items));
    if (Date.parse(prog.endTime) > Date.now()) {
      const t = String(prog.title || "");
      out.title = (t.length > 40 && prog.series?.title) || t || name;
    }
    // Pauseskærmen viser altid kanalen foran programmet: "P3 · WeekendMorgen", men ikke "P3 · P3 med ...".
    const kan = name.replace(/^DR\s+/i, "");
    if (out.title !== name) out.line = out.title.toLowerCase().includes(kan.toLowerCase()) ? out.title : `${kan} · ${out.title}`;
    // Lyden er ca. et halvt minut efter DR's liste (samme forsinkelse, som Music Assistant regner med).
    const at = Date.now() - 30000;
    const cur = (dr.tracks[slug] || [])
      .map((x) => ({ x, from: Date.parse(x.playedTime) }))
      .filter(({ x, from }) => from <= at && at < from + Number(x.durationMilliseconds || 0))
      .sort((a, b) => b.from - a.from)[0];
    if (cur) out.song = [cur.x.title, cur.x.description].filter(Boolean).join(" - ");
    return out;
  }

  _drLoad(key, path, every, done) {
    const dr = this._dr;
    if (Date.now() < (dr.next[key] || 0)) return;
    dr.next[key] = Date.now() + every;
    // Nøglen er den offentlige, som DR's egen webafspiller sender; den er ikke personlig.
    fetch(`https://api.dr.dk/radio/v5/${path}`, { headers: { Accept: "application/json", "x-apikey": "6Wkh8s98Afx1ZAaTT4FuWODTmvWGDPpR" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((d) => { done(d); this._saverDraw(); if (!this._svEl && this._page === "music") this._mRadioDraw(); })
      .catch((e) => {
        dr.next[key] = Date.now() + Math.max(every, 60000);
        console.warn("Familietavle: DR", key, e);
      });
  }

  _saverDraw() {
    if (!this._svEl || !this._hass) return;
    const root = this._svEl.shadowRoot;
    const now = new Date();
    const set = (q, html) => {
      const el = root.querySelector(q);
      if (el._h !== html) { el._h = html; el.innerHTML = html; }
    };
    const nat = this._saverNight(now);
    const sv = root.querySelector(".sv");
    sv.classList.toggle("nat", nat != null);
    sv.style.setProperty("--lys", nat ?? 1);
    set(".t", hm(now).replace(/^(\d+)\D(\d+)$/, "<span>$1</span><i>:</i><span>$2</span>"));
    // v1.66.2: udetemperaturen fra tavlens vejr-entitet efter datoen (hele grader som resten af tavlen).
    const temp = this._st(this._config.weather)?.attributes.temperature;
    const deg = temp == null ? "" : ` · ${String(Math.round(temp) || 0).replace("-", "−")}\u00a0°C`;
    set(".d", `${DAY_LONG[now.getDay()]} ${now.getDate()}. ${MONTHS[now.getMonth()]}${deg}`);
    const mus = this._saverMusic();
    set(".m", mus.map((x) => x.radio ? `<div class="s r"><b>${esc(x.line || x.title)}</b><span>${esc(x.song || "") || "&nbsp;"}</span>${mus.length > 1 ? `<small>${esc(x.room)}</small>` : ""}</div>` : `<div class="s"><b>${esc(x.title)}</b>${x.artist ? `<span>${esc(x.artist)}</span>` : ""}${mus.length > 1 ? `<small>${esc(x.room)}</small>` : ""}</div>`).join(""));
  }

  /* ---------- v1.58: skærmtastatur til touchskærm uden tastatur ---------- */
  // keyboard: true = altid, false = aldrig, ellers (standard) pr. skærm: slås til i den skjulte skærm-menu
  // eller med ?ft_keyboard=1 i adressen. Valget gemmes i browseren på den skærm.
  _kbOn() {
    const c = this._config.keyboard;
    if (c === true || c === false) return c;
    try {
      const m = /[?&]ft_keyboard=([01])/.exec(location.search);
      if (m) localStorage.setItem("ft_keyboard", m[1]);
      return localStorage.getItem("ft_keyboard") === "1";
    } catch (e) {
      return false;
    }
  }

  _kbSet(on) {
    try { localStorage.setItem("ft_keyboard", on ? "1" : "0"); } catch (e) {}
    if (!on) this._kbHide();
  }

  _kbIsText(el) {
    return !!el && el.id && (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && /^(text|search)$/.test(el.type)));
  }

  _kbAfterRender() {
    const root = this.shadowRoot;
    if (!this._kbBound) {
      this._kbBound = true;
      root.addEventListener("focusin", (e) => { if (this._kbOn() && this._kbIsText(e.target)) this._kbShow(e.target.id); });
      root.addEventListener("pointerdown", (e) => {
        const t = e.composedPath()[0];
        if (this._kbOn() && this._kbIsText(t)) this._kbShow(t.id);
      });
      root.addEventListener("focusout", () => {
        clearTimeout(this._kbOutT);
        this._kbOutT = setTimeout(() => { if (!this._kbIsText(this.shadowRoot.activeElement)) this._kbHide(); }, 150);
      });
    }
    if (!this._kbOn()) return this._kbHide();
    // Undertryk et eventuelt indbygget skærmtastatur, så der ikke kommer to.
    root.querySelectorAll("input[type=text], input[type=search], textarea").forEach((el) => el.setAttribute("inputmode", "none"));
    if (this._kbEl && this._kbEl.isConnected && !this._kbIsText(root.activeElement) && !root.getElementById(this._kbTarget)) this._kbHide();
  }

  _kbShow(id) {
    this._kbTarget = id;
    if (!this._kbEl || !this._kbEl.isConnected) this._kbBuild();
    this._kbEl.style.display = "block";
    this._kbShift = !(this._kbField() || {}).value;
    this._kbDraw();
    const h = this._kbEl.offsetHeight || 320;
    const w = this.shadowRoot.querySelector(".wrap");
    this._kbVisible = true;
    this._kbH = h;
    if (w) { w.classList.add("kbopen"); w.style.setProperty("--kbh", h + "px"); }
    const f = this._kbField();
    if (f) {
      const r = f.getBoundingClientRect();
      // Søgefeltet på Musik skal have plads til resultater mellem sig og tastaturet.
      if (id === "msearch" && r.bottom > (innerHeight - h) * 0.45) f.closest(".msrow").scrollIntoView({ block: "start" });
      else if (r.bottom > innerHeight - h - 10) f.scrollIntoView({ block: "center" });
    }
  }

  _kbHide() {
    this._kbVisible = false;
    if (this._kbEl) this._kbEl.style.display = "none";
    const w = this.shadowRoot && this.shadowRoot.querySelector(".wrap");
    if (w) w.classList.remove("kbopen");
  }

  _kbField() {
    return this._kbTarget ? this.shadowRoot.getElementById(this._kbTarget) : null;
  }

  _kbBuild() {
    const host = document.createElement("div");
    host.setAttribute("data-familietavle-keyboard", "");
    host.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:none;";
    const sr = host.attachShadow({ mode: "open" });
    sr.innerHTML = `<style>${KB_STYLE}</style><div class="kb" part="kb"></div>`;
    document.body.appendChild(host);
    this._kbEl = host;
    const kb = sr.querySelector(".kb");
    // pointerdown + preventDefault: fokus bliver i tekstfeltet, og tasten reagerer med det samme.
    kb.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const b = e.composedPath().find((x) => x.dataset && x.dataset.k != null);
      if (!b) return;
      b.classList.add("down");
      const k = b.dataset.k;
      this._kbPress(k);
      if (k === "back") {
        clearTimeout(this._kbRep);
        const rep = () => { this._kbPress("back"); this._kbRep = setTimeout(rep, 70); };
        this._kbRep = setTimeout(rep, 450);
      }
    });
    const up = () => {
      clearTimeout(this._kbRep);
      kb.querySelectorAll(".down").forEach((x) => x.classList.remove("down"));
    };
    kb.addEventListener("pointerup", up);
    kb.addEventListener("pointercancel", up);
    kb.addEventListener("pointerleave", up);
    kb.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  _kbDraw() {
    const kb = this._kbEl.shadowRoot.querySelector(".kb");
    const sym = this._kbSym;
    const up = this._kbShift;
    const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"];
    const rows = sym
      ? [digits, ["!", "?", "@", "#", "&", "/", "(", ")", "=", "+", "*"], [":", ";", '"', "'", "%", "€", "<", ">", "_", "~", "°"], ["abc", "hide", "space", "enter"]]
      : [digits, ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "å"], ["a", "s", "d", "f", "g", "h", "j", "k", "l", "æ", "ø"], ["shift", "z", "x", "c", "v", "b", "n", "m", ",", ".", "-"], ["sym", "hide", "space", "enter"]];
    const lab = { back: "⌫", shift: "⇧", sym: "?!#", abc: "abc", hide: "⌄ Skjul", space: "mellemrum", enter: "OK" };
    kb.innerHTML = rows
      .map((r) => `<div class="row">${r.map((k) => {
        const txt = lab[k] || (up && k.length === 1 ? k.toUpperCase() : k);
        const cls = k.length > 1 ? ` w-${k}${k === "shift" && up ? " on" : ""}` : "";
        return `<button type="button" class="key${cls}" data-k="${esc(k)}">${esc(txt)}</button>`;
      }).join("")}</div>`)
      .join("");
  }

  _kbPress(k) {
    this._armReturn();
    if (k === "hide") {
      const f = this._kbField();
      this._kbHide();
      if (f) f.blur();
      return;
    }
    if (k === "shift") { this._kbShift = !this._kbShift; return this._kbDraw(); }
    if (k === "sym" || k === "abc") { this._kbSym = k === "sym"; return this._kbDraw(); }
    let t = this._kbField();
    if (!t) return this._kbHide();
    if (this.shadowRoot.activeElement !== t) t.focus();
    if (k === "enter") {
      t.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true, cancelable: true }));
      return;
    }
    const v = t.value;
    let s = t.selectionStart ?? v.length;
    const e = t.selectionEnd ?? v.length;
    let ins = k === "space" ? " " : k;
    if (k === "back") {
      if (s === e && s > 0) s--;
      ins = "";
    } else if (this._kbShift && !this._kbSym) ins = ins.toUpperCase();
    const max = t.maxLength > 0 ? t.maxLength : Infinity;
    if (ins && v.length - (e - s) + ins.length > max) return;
    t.value = v.slice(0, s) + ins + v.slice(e);
    const pos = s + ins.length;
    try { t.setSelectionRange(pos, pos); } catch (x) {}
    t.dispatchEvent(new Event("input", { bubbles: true }));
    // Stort bogstav efter tom tekst og efter ". ", "! " og "? ".
    const nv = (this._kbField() || t).value.slice(0, pos);
    const auto = !nv || /[.!?]\s$/.test(nv);
    if (k.length === 1 || k === "space" || k === "back") {
      const want = auto && !this._kbSym;
      if (want !== this._kbShift) { this._kbShift = want; this._kbDraw(); }
    }
    // Kortet kan have tegnet feltet om: sørg for at fokus er i det nye felt.
    t = this._kbField();
    if (t && this.shadowRoot.activeElement !== t) t.focus();
  }

  /* ---------- v1.58: skjult skærm-menu (hold fingeren på uret i 3 sekunder) ---------- */
  _bindAdmin() {
    const root = this.shadowRoot;
    if (!this._admWin) {
      this._admWin = true;
      const stop = () => clearTimeout(this._admT);
      window.addEventListener("pointerup", stop);
      window.addEventListener("pointercancel", stop);
    }
    root.querySelectorAll("#clock").forEach((el) => {
      el.addEventListener("pointerdown", () => {
        clearTimeout(this._admT);
        this._admT = setTimeout(() => this._adminAsk(), Number(this._config.admin_hold_seconds || 3) * 1000);
      });
      el.addEventListener("contextmenu", (e) => e.preventDefault());
    });
    const ov = root.querySelector("[data-admclose]");
    if (!ov) return;
    const close = () => { this._admin = false; this._admMsg = ""; this._render(); };
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    root.querySelectorAll("[data-admx]").forEach((b) => b.addEventListener("click", close));
    root.querySelectorAll("[data-adm]").forEach((b) => b.addEventListener("click", () => this._adminDo(b.getAttribute("data-adm"))));
  }

  _adminAsk() {
    if (this._admin) return;
    const open = () => { this._admin = true; this._admMsg = ""; this._render(); };
    if (!this._config.adult_pin) return open();
    this._confirm = { pin: true, confirm: "Skærm-menu", run: open };
    this._render();
  }

  _kioskCfg() {
    return this._config.kiosk || {};
  }

  _renderAdmin() {
    const k = this._kioskCfg();
    const kb = this._kbOn();
    const sv = this._saverOn();
    const kbFixed = this._config.keyboard === true || this._config.keyboard === false;
    const btn = (act, icon, txt, sub, cls) => `<button class="admbtn ${cls || ""}" data-adm="${act}"><ha-icon icon="${icon}"></ha-icon><span><b>${txt}</b>${sub ? `<small>${sub}</small>` : ""}</span></button>`;
    const rows = [
      btn("reload", "mdi:refresh", "Genindlæs tavlen", "Henter siden på ny"),
      kbFixed ? "" : btn("kb", kb ? "mdi:keyboard-off-outline" : "mdi:keyboard-outline", kb ? "Slå skærmtastatur fra" : "Slå skærmtastatur til", "Gælder kun denne skærm"),
      btn("saver", sv ? "mdi:sleep-off" : "mdi:sleep", sv ? "Slå pauseskærm fra" : "Slå pauseskærm til", `Ur og musik på sort efter ${this._saverMin()} min. Gælder kun denne skærm`),
      btn("savernow", "mdi:clock-outline", "Vis pauseskærm nu", "Tryk på skærmen for at vende tilbage"),
      (this._config.screensaver || {}).night ? btn("savernat", "mdi:weather-night", "Vis natskærm nu", "Pauseskærmen, som den ser ud om natten") : "",
      btn("test3d", "mdi:cube-outline", "Test 3D på skærmen", "Opdigtet hus med regn og sne. Måler billeder pr. sekund"),
      btn("ha", "mdi:application-cog-outline", "Vis Home Assistants menuer", "Til at redigere dashboardet"),
      k.exit ? btn("exit", "mdi:exit-to-app", "Afslut kiosk", "Lukker browseren, så skrivebordet kommer frem") : "",
      k.start ? btn("start", "mdi:play-circle-outline", "Start kiosk igen", "Åbner tavlen på skærmen igen") : "",
      k.reboot ? btn("reboot", "mdi:restart", "Genstart skærmen", "", "warn") : "",
      k.poweroff ? btn("poweroff", "mdi:power", "Sluk skærmen", "Tænd igen med knappen på computeren", "warn") : "",
    ].join("");
    const hint = k.exit || k.reboot || k.poweroff ? "" : `<div class="admhint">Afslut kiosk, genstart og sluk vises, når <code>kiosk:</code> er sat op i dashboardets konfiguration.</div>`;
    return `<div class="overlay" data-admclose><div class="modal admmodal" role="dialog" aria-modal="true" aria-label="Skærm-menu">
      <div class="mhead"><h2>Skærm-menu</h2><button class="x" data-admx aria-label="Luk">×</button></div>
      <div class="admgrid">${rows}</div>
      ${hint}
      ${this._admMsg ? `<div class="admmsg">${esc(this._admMsg)}</div>` : ""}
      <div class="foot">Familietavle v${FT_VERSION}</div>
    </div></div>`;
  }

  _adminDo(act) {
    const k = this._kioskCfg();
    if (act === "reload") return location.reload();
    if (act === "kb") {
      this._kbSet(!this._kbOn());
      this._admMsg = this._kbOn() ? "Skærmtastaturet er slået til på denne skærm." : "Skærmtastaturet er slået fra på denne skærm.";
      return this._render();
    }
    if (act === "saver") {
      const on = !this._saverOn();
      try { localStorage.setItem("ft_saver", on ? "1" : "0"); } catch (e) {}
      this._admMsg = on ? `Pauseskærmen er slået til på denne skærm (efter ${this._saverMin()} min. uden berøring).` : "Pauseskærmen er slået fra på denne skærm.";
      return this._render();
    }
    if (act === "savernow" || act === "savernat") {
      this._svTest = act === "savernat";
      this._admin = false;
      this._render();
      return this._saverShow();
    }
    if (act === "test3d") return this._test3d();
    if (act === "ha") {
      location.href = location.pathname + "?disable_km";
      return;
    }
    const svc = k[act];
    if (!svc) return;
    const run = async () => {
      const [d, s] = String(svc).split(".");
      this._admin = true;
      this._admMsg = "Sender …";
      this._render();
      try {
        await this._hass.callService(d, s, k.data || {});
        this._admMsg = act === "exit" ? "Kiosk lukkes." : act === "start" ? "Tavlen startes på skærmen." : act === "reboot" ? "Skærmen genstarter." : "Skærmen slukker.";
      } catch (e) {
        this._admMsg = `Det lykkedes ikke: ${e && e.message ? e.message : e}`;
      }
      this._render();
    };
    if (act === "start") return run();
    const q = { exit: "Afslut kiosk? Skrivebordet kommer frem, og tavlen er væk, til den startes igen.", reboot: "Genstart skærmen?", poweroff: "Sluk skærmen? Den tændes igen med knappen på computeren." }[act];
    this._admin = false;
    this._confirm = { confirm: q, run };
    this._render();
  }

  // v1.75: 3D-testen ligger i sin egen fil og hentes kun, når nogen trykker på knappen.
  async _test3d() {
    if (this._t3Busy) return;
    this._t3Busy = true;
    this._admMsg = "Henter 3D-testen …";
    this._render();
    try {
      const m = await import(`./familietavle-3d.js?v=${FT_VERSION}`);
      this._admin = false;
      this._admMsg = "";
      m.open3dTest({ version: FT_VERSION });
    } catch (e) {
      this._admMsg = `3D-testen kunne ikke hentes: ${e && e.message ? e.message : e}`;
    }
    this._t3Busy = false;
    this._render();
  }

  /* ---------- v1.77: huset i 3D ---------- */
  // Siden åbnes fra Hjemmet, når der findes en model3d: i dashboardets YAML. Selve husmodellen er en privat fil i Home Assistants
  // medier og hentes med login. Viseren (familietavle-3d.js) lever uden for _render, så grafikken ikke startes forfra ved hver tegning.
  _h3Cfg() {
    const c = this._config && this._config.model3d;
    return c && c.file ? c : null;
  }

  _h3Entities() {
    const c = this._h3Cfg();
    if (!c || this._page !== "house3d") return [];
    const m = this._h3?.model?.meta;
    return [...(m ? m.enheder.map((e) => e.id) : []), ...Object.values(c.people || {}), c.robot_room, ...this._h3Cars().map((x) => x.at), ...(m?.lader ? [m.lader.id, ...m.lader.biler.map((x) => x?.id)] : []), ...this._musicPlayers().map((p) => p.radio_entity), ...this._houseEntities()].filter(Boolean);
  }

  // Bilerne i samme rækkefølge som i modellen. En bil uden egen placering kan følge en telefon: model3d.car_trackers.
  _h3Cars() {
    const at = this._h3Cfg()?.car_trackers || [];
    return this._cars().map((c, i) => ({ c, i, id: i ? "car" + i : "car", at: at[i] || c.tracker })).filter((x) => x.at);
  }

  // Huset lægges klar på forhånd, så siden kan vises med det samme: på vægskærmen kort efter start, på telefonen når Hjemmet
  // eller "Mere" åbnes (her ligger knappen). Når siden lukkes, bliver huset stående; på telefonen højst fem minutter.
  _h3Soon() {
    if (!this._h3Cfg()) return;
    const fon = this._fon(), near = this._page === "house" || (fon && !!this._fmOpen), sig = (this._page || "") + near;
    if (sig === this._h3Sig) return;
    this._h3Sig = sig;
    clearTimeout(this._h3Tm);
    if (this._h3 || this._h3Park || this._page === "house3d" || (fon && !near) || navigator.connection?.saveData) return;
    this._h3Tm = setTimeout(() => (window.requestIdleCallback || setTimeout)(() => {
      if (this.isConnected && !document.hidden && !this._h3 && !this._h3Park) this._h3Keep(this._h3New());
    }), near ? 400 : 15000);
  }

  _h3Keep(h) {
    this._h3Park = h;
    clearTimeout(this._h3Kt);
    if (this._fon()) this._h3Kt = setTimeout(() => this._h3Drop(), 300000);
  }

  _h3Drop() {
    clearTimeout(this._h3Kt);
    const h = this._h3Park;
    this._h3Park = null;
    if (h) this._h3Kill(h);
  }

  _h3Kill(h) {
    h.dead = true;
    if (h.api) h.api.destroy();
    h.el.remove();
  }

  // Viser og husmodel. Modellen gemmes i browseren, så den kun hentes, når filen er ny.
  _h3Load() {
    const file = this._h3Cfg().file;
    if (this._h3Src?.file === file) return this._h3Src.p;
    const src = (this._h3Src = { file });
    const lib = import(`./familietavle-3d.js?v=${FT_VERSION}`), old = this._h3Db("get", file);
    lib.catch(() => {});
    src.p = (async () => {
      const kept = await old;
      if (kept?.buf) {
        const m = await lib;
        const model = await m.parseHouse(kept.buf).catch(() => null);
        if (model) {
          this._h3Fresh(src, m, kept).catch((e) => console.warn("Familietavle 3D:", e));
          return { m, model };
        }
      }
      const r = await this._h3Get(file), tag = this._h3Tag(r), [m, buf] = await Promise.all([lib, r.arrayBuffer()]);
      const model = await m.parseHouse(buf);
      if (tag) this._h3Db("put", file, { buf, tag });
      return { m, model };
    })();
    src.p.catch(() => { if (this._h3Src === src) this._h3Src = null; });
    return src.p;
  }

  async _h3Get(file) {
    let url;
    try {
      url = (await this._hass.callWS({ type: "media_source/resolve_media", media_content_id: file })).url;
    } catch (e) {
      throw new Error(`Home Assistant kender ikke filen: ${e && e.message ? e.message : e}`);
    }
    const r = await fetch(url);
    if (!r.ok) throw Object.assign(new Error(r.status === 404 ? "Filen med husmodellen findes ikke i Medier." : `Filen med husmodellen kunne ikke hentes (${r.status}).`), { status: r.status });
    return r;
  }

  _h3Tag(r) {
    const h = r.headers, d = h.get("etag") || h.get("last-modified");
    return d ? d + "|" + h.get("content-length") : "";
  }

  // Den gemte model vises straks. Er der lagt en ny fil i Medier, hentes den bagefter og skiftes ind.
  async _h3Fresh(src, m, kept) {
    let r;
    try { r = await this._h3Get(src.file); } catch (e) { if (e.status === 404) this._h3Db("delete", src.file); throw e; }
    const tag = this._h3Tag(r);
    if (tag && tag === kept.tag) return void r.body?.cancel().catch(() => {});
    const buf = await r.arrayBuffer(), model = await m.parseHouse(buf);
    await (tag ? this._h3Db("put", src.file, { buf, tag }) : this._h3Db("delete", src.file));
    if (this._h3Src !== src) return;
    this._h3Src = { file: src.file, p: Promise.resolve({ m, model }) };
    this._h3Drop();
    if (!this._h3) { this._h3Sig = null; this._h3Soon(); } else if (!this._mDrag) { this._h3Close(true); this._render(); }
  }

  // Lille lager i browseren. Findes det ikke (privat vindue, fyldt disk), hentes filen bare hver gang.
  _h3Db(op, key, val) {
    return new Promise((done) => {
      try {
        const q = indexedDB.open("familietavle-3d", 1);
        q.onupgradeneeded = () => q.result.createObjectStore("model");
        q.onerror = q.onblocked = () => done(null);
        q.onsuccess = () => {
          const db = q.result;
          try {
            const t = db.transaction("model", op === "get" ? "readonly" : "readwrite"), o = t.objectStore("model");
            if (op === "put") o.clear(); // kun én model ad gangen
            const a = op === "put" ? o.put(val, key) : o[op](key);
            t.oncomplete = () => { db.close(); done(op === "get" ? a.result : true); };
            t.onerror = t.onabort = () => { db.close(); done(null); };
          } catch (e) { db.close(); done(null); }
        };
      } catch (e) { done(null); }
    });
  }

  _h3New() {
    const el = document.createElement("div");
    el.style.cssText = "position:absolute;inset:0;overflow:hidden;border-radius:inherit";
    const h = { el, view: "ude", sel: null, api: null, model: null, err: "", busy: true };
    this._h3Build(h);
    return h;
  }

  async _h3Build(h) {
    try {
      const { m, model } = await this._h3Load();
      if (h.dead) return;
      h.model = model;
      h.api = m.openHouse(h.el, {
        model,
        quality: this._h3Cfg().quality || (navigator.hardwareConcurrency > 4 ? "hoej" : "mellem"),
        paused: () => !!this._svEl,
        onDrag: (on) => { this._mDrag = on; if (on) this._armReturn(); },
        onPick: (id) => (this._h3CanTog(id) ? this._h3Tog(id) : this._h3Pick(id)),
        onFail: (t) => { if (this._h3 === h) this._h3Fail(t); else if (this._h3Park === h) this._h3Drop(); },
      });
      if (this._h3 === h) this._h3Sync();
      await h.api.setView(h.view);
      if (h.dead) return;
      h.busy = false;
      if (this._h3 !== h) return h.api.warm();
      this._render();
      this._h3Shown(h);
    } catch (e) {
      console.warn("Familietavle 3D:", e);
      if (this._h3 === h) this._h3Fail(e && e.message ? e.message : String(e));
      else if (this._h3Park === h) this._h3Drop();
    }
  }

  // Tag det hus, der står klar, eller begynd på et nyt.
  _h3Take() {
    clearTimeout(this._h3Tm);
    clearTimeout(this._h3Kt);
    const before = this._h3Moved(), h = this._h3Park || this._h3New(); // læses, før bilernes nye tilstand gemmes
    this._h3Park = null;
    this._h3 = h;
    Object.assign(h, { view: "ude", sel: null, want: {}, before, back: true });
    if (!h.busy) this._h3Shown(h);
  }

  _h3Shown(h) {
    setTimeout(() => { if (this._h3 === h && h.before) { h.before = null; this._h3Sync(); } }, 1200);
  }

  _h3Fail(text) {
    const h = this._h3;
    if (h.api) h.api.destroy();
    h.api = null; h.busy = false; h.err = text;
    this._mDrag = false;
    if (this._page === "house3d") this._render();
  }

  _h3Close(all) {
    const h = this._h3;
    if (all) this._h3Drop();
    if (!h) return;
    this._h3 = null;
    if (h.api) this._mDrag = false;
    if (all || h.err) return this._h3Kill(h);
    h.el.remove();
    h.view = "ude";
    if (h.api) { h.api.rest(); h.api.setView("ude"); }
    this._h3Keep(h);
  }

  _h3Pick(id) {
    const h = this._h3;
    if (!h) return;
    h.sel = id || null;
    const e = id && h.model.meta.enheder.find((x) => x.id === id);
    if (e && e.view !== h.view) return this._h3View(e.view, true);
    this._render();
  }

  // Et tryk på lampens ikon tænder og slukker den. Farven skifter med det samme og falder tilbage, hvis lampen ikke svarer.
  _h3CanTog(id) {
    const s = this._st(id)?.state;
    return /^(light|switch)\./.test(id || "") && (s === "on" || s === "off") && !this._h3Tile(id)?.confirm;
  }

  _h3Tog(id) {
    const h = this._h3;
    if (!h || !this._h3CanTog(id)) return this._h3Pick(id);
    const e = h.model.meta.enheder.find((x) => x.id === id), d = this._h3Dev(e), on = !(d.real ?? d.on), w = { on };
    h.want = { ...h.want, [id]: w };
    const undo = () => { if (h.want[id] === w) { delete h.want[id]; if (this._h3 === h) this._render(); } };
    setTimeout(undo, 6000);
    this._armReturn();
    this._hass.callService("homeassistant", on ? "turn_on" : "turn_off", { entity_id: id }).catch((x) => { console.warn("Familietavle 3D:", x); undo(); this._toast(`${e.navn} svarede ikke.`); });
    this._render();
  }

  _h3View(v, keep) {
    const h = this._h3;
    if (!h || !h.api) return;
    h.view = v;
    if (!keep) h.sel = null;
    this._render();
    h.api.setView(v);
  }

  // Tilstanden for en enhed: on = i brug, na = kan ikke nås.
  _h3Dev(e) {
    const st = this._st(e.id), s = st ? st.state : "unavailable", d = e.id.split(".")[0];
    const na = /^(unavailable|unknown)$/i.test(s);
    if (d === "media_player") {
      const p = this._musicPlayers().find((x) => x.entity === e.id || x.radio_entity === e.id);
      if (p) {
        const radio = this._st(p.radio_entity), r = this._mRadio(p), heos = !!(r && r.on) || (radio && radio.state === "playing"), best = na && radio ? radio : st;
        const on = s === "playing" || !!heos;
        const txt = r && r.on ? r.seen ? `${r.source.replace(/\s*\([^)]*\)\s*$/, "")} · sidst set ${hm(new Date(r.seen))}` : this._mRadioTxt(r).filter((x) => x && x !== "Radio").join(" · ") : this._mStatus(s === "playing" || !heos ? best : radio);
        return { on, na: !on && this._mDown(p), name: p.name, text: txt, p };
      }
      const on = ["on", "playing", "paused", "idle", "buffering"].includes(s), a = st ? st.attributes : {};
      return { on, na, name: e.navn, text: on ? [s === "paused" ? "Pause" : "Tændt", a.media_title || a.app_name || a.source].filter(Boolean).join(" · ") : na ? "Ikke tilgængelig" : "Slukket" };
    }
    if (d === "light" || d === "switch") {
      const w = this._h3?.want?.[e.id];
      // Udendørs væglamper lyser først, når solen er gået ned, selv om deres kontakt er tændt hele dagen.
      if (!na && e.id === this._h3?.model?.meta.vaeglamper?.id && (w ? w.on : s === "on") && this._st("sun.sun")?.state === "above_horizon") return { on: false, real: true, na, name: e.navn, text: "Tænder ved solnedgang" };
      if (w && !na && w.on !== (s === "on")) return { on: w.on, na, name: e.navn, text: w.on ? "Tændt" : "Slukket" };
      const b = s === "on" && st.attributes.brightness ? Math.max(1, Math.round((st.attributes.brightness / 255) * 100)) : null;
      return { on: s === "on", na, name: e.navn, text: na ? "Ikke tilgængelig" : s === "on" ? `Tændt${b ? ` · ${b} %` : ""}` : "Slukket" };
    }
    if (d === "vacuum") {
      const room = this._st(this._h3Cfg().robot_room)?.state, out = !na && s !== "docked";
      const T = { cleaning: "Støvsuger", returning: "Kører hjem", idle: "Holder stille", paused: "Pause", error: "Fejl", docked: "I dock" };
      return { on: s === "cleaning" || s === "returning", na, name: e.navn, out, room: /^(unknown|unavailable)?$/.test(room || "") ? null : room, text: na ? "Ikke tilgængelig" : (T[s] || s) + (out && room && !/^(unknown|unavailable)$/.test(room) ? ` · ${room}` : "") };
    }
    if (d === "lawn_mower") {
      const T = { mowing: ["Klipper", "mow"], returning: ["Kører hjem", "home"], docked: ["I laderen", "dock"], paused: ["Pause", "stop"], error: ["Fejl", "stop"] }[s];
      return { on: s === "mowing" || s === "returning", na, name: e.navn, mode: T ? T[1] : "", text: na ? "Ikke tilgængelig" : T ? T[0] : s };
    }
    const t = this._h3Tile(e.id);
    if (t && t.type === "washer") { const left = parseInt(this._st(t.time_left)?.state, 10) || 0; return { on: !na, na: false, name: t.name || e.navn, text: na ? "Slukket" : left ? `Kører · ${left} min tilbage` : "Kører" }; }
    if (t && t.type === "dishwasher") return { on: s === "run", na: false, name: t.name || e.navn, text: { run: "Kører", finished: "Færdig", delayedstart: "Udskudt start", ready: "Klar", pause: "Pause", actionrequired: "Kræver handling", error: "Fejl" }[s] || "Slukket" };
    return { on: s === "on", na, name: e.navn, text: na ? "Ikke tilgængelig" : s };
  }

  // Felterne fra siden Hjemmet genbruges, så knapper og bekræftelser er de samme begge steder.
  _h3Tile(id) {
    for (const sec of (this._config.house && this._config.house.sections) || []) for (const t of sec.tiles || []) if ([t.entity, t.phase, t.state].includes(id)) return t;
    return null;
  }

  _h3People() {
    return Object.entries(this._h3Cfg().people || {}).map(([key, id]) => {
      const p = this._person(key) || { key, name: key, color: "#5b6b7c" }, st = this._st(id), s = st?.state;
      const home = s === "home", na = !s || s === "unknown" || s === "unavailable";
      return { ...p, id, home, na, text: na ? "Ukendt" : home ? "Hjemme" : s === "not_home" ? "Ude" : s, since: st?.last_changed };
    });
  }

  // Bilens position er ofte ukendt et øjeblik. Den bliver derfor stående, som den stod sidst, til den med sikkerhed er kørt.
  _h3CarStates() {
    const list = this._h3Cars().map(({ c, i, id, at }) => {
      const s = this._h3At(at), known = s != null, key = "ft_h3car:" + at;
      let home = known ? s === "home" : null;
      try {
        if (known) localStorage.setItem(key, home ? "1" : "0");
        else home = localStorage.getItem(key) === "1";
      } catch (e) {}
      const soc = this._num(c.battery), ch = this._isCharging(c);
      return { c, i, id, home: !!home, soc, charging: ch, name: c.name || "Bilen", text: [home ? (known ? "Hjemme" : "Hjemme, sidst set") : s === "drive" ? "Kører" : "Ude", soc != null ? `${soc} %` : "", ch ? "lader" : ""].filter(Boolean).join(" · ") };
    });
    const k = list.find((x) => x.i === this._h3Cable(list));
    if (k && !k.charging) k.text += " · kabel i";
    return list;
  }

  // Hvor er bilen? En bils egen sporing (device_tracker) er "unknown", mens den kører, for bilen melder kun sin position, når den er parkeret.
  // null = intet svar, og så bliver bilen stående, hvor den sidst var.
  _h3At(id) {
    const s = this._st(id)?.state;
    if (!s || s === "unavailable") return null;
    return s === "unknown" ? (id.startsWith("device_tracker.") ? "drive" : null) : s;
  }

  // Hvilken bil sidder ladekablet i? Laderen siger, at der er en bil; bilernes egne data siger hvilken. -1 = ingen.
  _h3Cable(cars) {
    const L = this._h3?.model?.meta.lader;
    if (!L) return -1;
    const val = (id) => { const v = this._st(id)?.state; return !v || ["unknown", "unavailable"].includes(v) ? null : v; };
    const box = val(L.id), home = cars.filter((k) => k.home);
    if (box != null && !box.startsWith("connected")) return -1;
    const has = home.find((k) => { const b = L.biler[k.i], v = b && val(b.id); return v != null && (b.til ? b.til.includes(v) : !b.fra.includes(v)); });
    return has ? has.i : box != null && home.length === 1 ? home[0].i : -1;
  }

  // Pladserne i indkørslen: 0 = til højre ved laderen, 1 = til venstre. Bilen med kablet i holder til højre. En bil beholder sin plads, til den kører.
  _h3Slots(cars, cable) {
    let old = {};
    try { old = JSON.parse(localStorage.getItem("ft_h3slots")) || {}; } catch (e) {}
    const slot = {}, home = cars.filter((k) => k.home);
    for (const k of home) if (old[k.i] === 0 || old[k.i] === 1) slot[k.i] = old[k.i];
    if (cable >= 0) for (const k of home) slot[k.i] = k.i === cable ? 0 : 1;
    for (const k of home) if (slot[k.i] == null) { const want = Math.min(k.i, 1); slot[k.i] = home.some((o) => o !== k && slot[o.i] === want) ? 1 - want : want; }
    try { localStorage.setItem("ft_h3slots", JSON.stringify(slot)); } catch (e) {}
    return slot;
  }

  // Er en bil kommet eller kørt inden for et kvarter, siden siden sidst var åben her, vises turen, når huset åbnes.
  _h3Moved() {
    const out = [];
    for (const { i, at } of this._h3Cars()) {
      const st = this._st(at), now = this._h3At(at);
      if (now == null || Date.now() - Date.parse(st.last_changed) > 15 * 60000) continue;
      let old = null;
      try { old = localStorage.getItem("ft_h3car:" + at); } catch (e) {}
      if (old != null && (old === "1") !== (now === "home")) out[i] = old === "1";
    }
    return out.length ? out : null;
  }

  _h3Sync() {
    const h = this._h3;
    if (!h || !h.api) return;
    const COL = { lyd: "#2f7fe0", tv: "#7a4fd0", lys: "#d9861a", maskine: "#1f8f63", robot: "#d2503c", klipper: "#4b8a2b" };
    const sun = this._st("sun.sun")?.attributes || {}, meta = h.model.meta, on = {}, color = {}, level = {}, marks = [];
    let robot = null, klipper = "";
    for (const e of meta.enheder) {
      const d = this._h3Dev(e), a = this._st(e.id)?.attributes || {};
      on[e.id] = d.on;
      if (d.on && e.type === "lys") {
        if (Array.isArray(a.rgb_color) && a.color_mode !== "color_temp") color[e.id] = "#" + a.rgb_color.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
        if (a.brightness) level[e.id] = a.brightness / 255;
      }
      if (e.type === "robot") robot = { out: d.out, room: d.room };
      if (e.type === "klipper") klipper = d.mode;
      marks.push({ id: e.id, type: e.type, color: COL[e.type], on: d.on, na: d.na, view: e.view, p: e.m || e.p, robot: e.type === "robot", klipper: e.type === "klipper" });
    }
    this._h3People().filter((p) => p.home).forEach((p, i) => marks.push({ id: p.id, text: p.key, color: p.color, on: true, view: "ude", p: meta.personer, dx: i * 1.05 }));
    const biler = meta.biler || [meta.bil], cars = [];
    const states = this._h3CarStates(), cable = this._h3Cable(states), slots = this._h3Slots(states, cable);
    for (const k of states) {
      if (!biler[k.i]) continue;
      cars[k.i] = h.before?.[k.i] ?? k.home;
      if (k.home) marks.push({ id: k.id, type: "bil", color: "#1f8f63", on: k.charging, view: "ude", p: biler[k.i].plads?.[slots[k.i]]?.maerke || biler[k.i].maerke });
    }
    h.api.update({ el: sun.elevation ?? 30, az: sun.azimuth ?? 180, weather: this._st(this._config.weather)?.state || "", month: new Date().getMonth() + 1, on, color, level, marks, cars, slots, cable, robot, klipper, sel: h.sel });
  }

  _h3Weather() {
    const st = this._st(this._config.weather);
    if (!st) return "";
    const t = st.attributes.temperature;
    const W = { sunny: "Sol", "clear-night": "Klart", partlycloudy: "Let skyet", cloudy: "Overskyet", fog: "Tåge", rainy: "Regn", pouring: "Kraftig regn", snowy: "Sne", "snowy-rainy": "Slud", lightning: "Torden", "lightning-rainy": "Torden og regn", windy: "Blæst", "windy-variant": "Blæst og skyer", hail: "Hagl" };
    return `<span class="h3wx">${esc([W[st.state] || "", t != null ? `${Math.round(t)}°` : ""].filter(Boolean).join(" · "))}</span>`;
  }

  _h3Detail() {
    const h = this._h3, id = h.sel;
    const person = this._h3People().find((p) => p.id === id);
    if (person) return this._hTile({ icon: person.home ? "mdi:home-account" : "mdi:walk", name: person.name, status: person.text, sub: person.since && !person.na ? `Siden ${hm(new Date(person.since))} ${sameDay(new Date(person.since), new Date()) ? "i dag" : `${new Date(person.since).getDate()}. ${MONTH_SHORT[new Date(person.since).getMonth()]}`}` : "", on: person.home });
    const k = this._h3CarStates().find((x) => x.id === id);
    if (k) {
      const r = this._num(k.c.range);
      return this._hTile({ icon: k.charging ? "mdi:car-electric" : "mdi:car-side", name: k.name, status: k.text, sub: r != null ? `Rækkevidde ${Math.round(r)} km` : "", on: k.charging, actions: this._act("Åbn Energi", () => this._openPage("energy")) });
    }
    const e = h.model.meta.enheder.find((x) => x.id === id);
    if (!e) return "";
    const t = this._h3Tile(id);
    if (t) return t.type === "washer" ? this._tileWasher(t) : t.type === "dishwasher" ? this._tileDishwasher(t) : this._tileEntity(t);
    if (!id.startsWith("media_player.")) return this._tileEntity({ entity: id, name: e.navn });
    const d = this._h3Dev(e), st = this._st(id), a = st ? st.attributes : {}, acts = [];
    if (d.p) {
      const r = this._mRadio(d.p), playing = st?.state === "playing";
      if (r) acts.push(this._act(r.on ? "Stop radio" : "Start radio", () => this._mRadioToggle(r), null, "go"));
      else if (playing || st?.state === "paused") acts.push(this._act(playing ? "Pause" : "Afspil", () => this._mSvc("media_player", playing ? "media_pause" : "media_play", { entity_id: (this._mGroup(d.p) || [id])[0] }), null, "go"));
      acts.push(this._act("Åbn Musik", () => { this._mTarget = d.p.entity; this._openPage("music"); }));
    } else if (["playing", "paused"].includes(st?.state)) acts.push(this._act(st.state === "playing" ? "Pause" : "Afspil", () => this._svc("media_player", st.state === "playing" ? "media_pause" : "media_play", { entity_id: id }), null, "go"));
    const vol = d.p ? this._mVol(d.p) : a.volume_level, show = !d.na && vol != null && (d.p || d.on), v = Math.round((vol || 0) * 50) * 2;
    return this._hTile({ icon: e.type === "tv" ? "mdi:television" : "mdi:speaker", name: d.name, status: d.text, sub: e.rum, on: d.on, off: d.na, actions: d.na ? "" : acts.join("") })
      + (show ? `<div class="volrow h3vol"><ha-icon icon="mdi:volume-high"></ha-icon><input type="range" min="0" max="100" step="2" value="${v}" data-h3vol="${esc(id)}" aria-label="Lydstyrke ${esc(d.name)}" style="--v:${v}%"><span class="volnum">${v}</span></div>` : "");
  }

  _render3d() {
    this._hActions = [];
    if (!this._h3) this._h3Take();
    const h = this._h3, names = h?.model?.meta.navne || { ude: "Udefra", f0: "Stueetage", f1: "1. sal" };
    const view = h ? h.view : "ude", ready = h && h.api && h.model;
    const seg = `<div class="h3seg" role="group" aria-label="Visning">${Object.entries(names).map(([k, n]) => `<button data-h3view="${k}" aria-pressed="${k === view}" class="${k === view ? "on" : ""}">${esc(n)}</button>`).join("")}</div>`;
    const over = h && h.err ? `<div class="h3msg"><b>Huset kan ikke vises</b><span>${esc(h.err)}</span><button class="hbtn go" data-h3retry>Prøv igen</button></div>` : !h || h.busy ? `<div class="h3msg h3wait"><span>Henter huset …</span></div>` : "";
    const ICON = { lyd: "mdi:speaker", tv: "mdi:television", lys: "mdi:lightbulb-outline", maskine: "mdi:washing-machine", robot: "mdi:robot-vacuum", klipper: "mdi:robot-mower" };
    const row = (id, icon, name, text, on, extra = "") => `<button class="h3row ${on ? "on" : ""}" data-h3sel="${esc(id)}">${icon}<span class="h3n"><b>${esc(name)}</b><small>${esc(text)}</small></span>${extra}<ha-icon class="h3go" icon="mdi:chevron-right"></ha-icon></button>`;
    const people = this._h3People(), cars = this._h3CarStates();
    let side = "";
    if (ready && h.sel) {
      side = `<div class="card h3card"><button class="h3all" data-h3sel=""><ha-icon icon="mdi:chevron-left"></ha-icon>Alle enheder</button><div class="h3detail">${this._h3Detail()}</div></div>`;
    } else {
      const devs = ready ? h.model.meta.enheder.filter((e) => e.view === view) : [];
      side = `<div class="card h3card">${view === "ude" && (people.length || cars.length) ? `<div class="chead"><h2>Hvem er hjemme</h2></div><div class="h3list">
          ${people.map((p) => row(p.id, `<span class="h3p ${p.home ? "" : "away"}" style="--pc:${p.color}">${esc(p.key)}</span>`, p.name, p.text, false)).join("")}
          ${cars.map((car) => row(car.id, `<span class="h3i ${car.charging ? "on" : ""}"><ha-icon icon="${car.charging ? "mdi:car-electric" : "mdi:car-side"}"></ha-icon></span>`, car.name, car.text, false)).join("")}</div>` : ""}
        ${ready ? `<div class="chead ${view === "ude" ? "h3h2" : ""}"><h2>${esc(names[view])}</h2></div>` : ""}<div class="h3list">
          ${devs.map((e) => { const d = this._h3Dev(e), ico = `<span class="h3i ${d.on ? "on" : ""} t-${e.type}"><ha-icon icon="${ICON[e.type] || "mdi:circle-outline"}"></ha-icon></span>`;
            return this._h3CanTog(e.id) ? `<div class="h3two"><button class="h3tog" data-h3tog="${esc(e.id)}" aria-pressed="${d.on}" aria-label="${esc(d.name)}">${ico}</button>${row(e.id, "", d.name, d.text, d.on)}</div>` : row(e.id, ico, d.name, d.text, d.on); }).join("") || `<div class="empty">${ready ? "Ingen enheder her." : ""}</div>`}</div></div>`;
    }
    return `${this._rb && !this._rb.page ? this._renderRb() : ""}<section class="h3scene"><div class="h3slot" data-h3slot></div>${seg}${over}</section><aside class="h3side">${side}</aside>`;
  }

  _bind3d() {
    const root = this.shadowRoot, slot = root.querySelector("[data-h3slot]");
    const h3 = this._h3;
    slot.appendChild(h3.el);
    if (h3.back) { h3.back = false; if (h3.api) h3.api.fit(); this._h3Sync(); if (h3.api) h3.api.setView(h3.view); } else this._h3Sync();
    root.querySelectorAll("[data-h3view]").forEach((b) => b.addEventListener("click", () => { const v = b.getAttribute("data-h3view"); if (this._h3?.api && v === this._h3.view && !this._h3.sel) this._h3.api.home(); else this._h3View(v); }));
    root.querySelectorAll("[data-h3sel]").forEach((b) => b.addEventListener("click", () => this._h3Pick(b.getAttribute("data-h3sel"))));
    root.querySelectorAll("[data-h3tog]").forEach((b) => b.addEventListener("click", () => this._h3Tog(b.getAttribute("data-h3tog"))));
    const again = root.querySelector("[data-h3retry]");
    if (again) again.addEventListener("click", () => { this._h3Close(true); this._render(); });
    root.querySelectorAll("[data-h3vol]").forEach((r) => {
      const num = r.parentElement.querySelector(".volnum"), id = r.getAttribute("data-h3vol");
      r.addEventListener("pointerdown", () => (this._mDrag = true));
      r.addEventListener("pointercancel", () => (this._mDrag = false));
      r.addEventListener("input", () => { num.textContent = r.value; r.style.setProperty("--v", r.value + "%"); });
      r.addEventListener("change", () => {
        this._mDrag = false;
        if (this._musicPlayers().some((p) => p.entity === id)) this._muteSet([id], false);
        this._svc("media_player", "volume_set", { entity_id: this._mVolEnt(id), volume_level: Number(r.value) / 100 });
      });
    });
  }

  _armReturn() {
    clearTimeout(this._returnTimer);
    if (this._fon()) return;
    if (this._mParty) return; // v1.71: Party bliver stående, til nogen lukker den
    const min = this._config.return_after_minutes;
    const home = this._homePage || null;
    if ((this._page || null) === home || !min) return;
    this._returnTimer = setTimeout(() => this._openPage(home), min * 60000);
  }

  _renderCalendar(today) {
    const c = this._config;
    const f = this._calFilter || "all";
    const monday = addDays(today, -((today.getDay() + 6) % 7));
    const weeks = c.calendar_weeks || 6;
    const list = [];
    for (let w = 0; w < weeks; w++) {
      const ws = addDays(monday, w * 7);
      const we = addDays(ws, 7);
      const last = addDays(ws, 6);
      let days = "";
      for (let d = 0; d < 7; d++) {
        const day = addDays(ws, d);
        if (day < today) continue;
        let evs = [...this._wasteOn(day), ...this._onDay(day).filter((e) => e.kind !== "presence" && (sameDay(e.start, day) || (sameDay(day, today) && e.start < day)))];
        const own = (e) => e.kind === "event" || e.kind === "work";
        if (f === "shared") evs = evs.filter((e) => !own(e) || e.people.length === 0);
        else if (f !== "all") evs = evs.filter((e) => !own(e) || e.people.includes(f) || e.info);
        if (!evs.length) continue;
        const isToday = sameDay(day, today);
        days += `<div class="cday ${isToday ? "today" : ""}">
          <div class="cdl">${DAY_SHORT[day.getDay()]} ${day.getDate()}.${isToday ? `<small>${this._calm() ? "I dag" : "I DAG"}</small>` : ""}</div>
          <div class="cevs">${evs
            .map((e) => {
              if (e.kind === "waste") return `<div class="cev waste"><span class="ct">Tømning</span><span class="cn">${this._wasteIcon(e, 18)}${esc(e.title)}</span><span class="cb"></span></div>`;
              const special = e.kind === "birthday" || e.kind === "holiday";
              const multi = !sameDay(e.start, new Date(e.end.getTime() - 1));
              let time = e.allDay ? (special ? "Mærkedag" : multi ? "til " + (new Date(e.end.getTime() - 1)).getDate() + "." : "Hele dagen") : multi && !sameDay(e.start, day) ? `til ${hm(e.end)}` : `${hm(e.start)}–${hm(e.end)}`;
              return `<div class="cev ${special ? "special" : ""}"><span class="ct">${esc(time)}</span><span class="cn">${special ? '<ha-icon icon="' + (e.kind === "birthday" ? "mdi:cake-variant" : "mdi:flag-variant") + '"></ha-icon>' : ""}${this._infoIc(e)}${esc(e.title)}</span><span class="cb">${e.info ? '<span class="tag">Info</span>' : e.kind === "event" && !e.people.length ? '<span class="tag">Fælles</span>' : this._badges(e)}</span></div>`;
            })
            .join("")}</div></div>`;
      }
      list.push(`<div class="cweek ${w === 0 ? "now" : ""}">
        <div class="cwh"><b>Uge ${isoWeek(ws)}</b> <span>${ws.getDate()}.${ws.getMonth() !== last.getMonth() ? " " + MONTH_SHORT[ws.getMonth()] : ""}–${last.getDate()}. ${MONTH_SHORT[last.getMonth()]}${last.getFullYear() !== today.getFullYear() ? " " + last.getFullYear() : ""}</span></div>
        ${days || '<div class="empty">Ingen aftaler</div>'}
        <button class="cmore" data-calweek="${w}" hidden></button>
      </div>`);
    }
    // v1.68: på liggende skærme står ugerne under hinanden i tre spalter med højde efter indhold, så alle ses på én gang.
    // På mindre skærme er spalterne "display:contents", og ugerne ligger i rækker som før.
    const per = Math.max(1, Math.ceil(weeks / 3));
    let html = "";
    for (let i = 0; i < weeks; i += per) html += `<div class="ccol">${list.slice(i, i + per).join("")}</div>`;
    const open = this._calWeek != null && list[this._calWeek];
    const pop = open ? `<div class="overlay" data-calweekx><div class="modal cwmodal" role="dialog" aria-modal="true" aria-label="Hele ugen">${open}<div class="addbtns"><button class="soft big" data-calweekclose>Luk</button></div></div></div>` : "";
    const pills = [{ k: "all", n: "Alle" }, { k: "shared", n: "Fælles" }, ...c.people.map((p) => ({ k: p.key, n: p.name, color: p.color }))]
      .map((x) => `<button class="pill ${f === x.k ? "on" : ""}" data-calf="${esc(x.k)}">${x.color ? `<span class="dot" style="background:${x.color}">${esc(x.k)}</span>` : ""}${esc(x.n)}</button>`)
      .join("");
    return { grid: `<div class="cgrid">${html}</div>${pop}`, pills };
  }

  // v1.68: får ugerne ikke plads, strammes linjerne i to trin; først derefter gemmes de sidste aftaler bag "+ N mere".
  _fitCal() {
    const g = this._page === "cal" && this.shadowRoot && this.shadowRoot.querySelector(".cgrid");
    if (!g) return;
    g.classList.remove("t1", "t2");
    g.querySelectorAll("[data-off]").forEach((x) => { x.hidden = false; x.removeAttribute("data-off"); });
    g.querySelectorAll(".cmore").forEach((x) => (x.hidden = true));
    const cols = [...g.querySelectorAll(".ccol")];
    if (!cols.length || getComputedStyle(cols[0]).display === "contents") return;
    const over = (c) => c.scrollHeight > c.clientHeight + 1;
    for (const t of ["t1", "t2"]) if (cols.some(over)) g.classList.add(t);
    const off = (x) => { x.hidden = true; x.setAttribute("data-off", ""); };
    for (const c of cols) {
      const wks = [...c.querySelectorAll(".cweek")].map((el) => ({ el, evs: [...el.querySelectorAll(".cev")], n: 0 }));
      for (let i = 0; i < 300 && over(c); i++) {
        const w = wks.reduce((a, b) => (b.evs.length > a.evs.length ? b : a));
        if (w.evs.length < 2) break;
        const ev = w.evs.pop();
        off(ev);
        const day = ev.closest(".cday");
        if (!day.querySelector(".cev:not([hidden])")) off(day);
        w.n++;
        const more = w.el.querySelector(".cmore");
        more.hidden = false;
        more.textContent = `+ ${w.n} mere`;
      }
    }
  }

  // v1.69: forsidens lister ruller ikke på liggende skærme. Først bliver linjerne lavere, derefter skjules de sidste
  // aftaler bag "+ N mere", som åbner kalenderen.
  _fitHome() {
    const m = !this._page && this.shadowRoot && this.shadowRoot.querySelector("main");
    if (!m) return;
    const people = m.querySelector(".people"), up = m.querySelector(".upcoming");
    const wide = matchMedia("(min-width: 1101px) and (orientation: landscape)").matches;
    const over = (x) => x.scrollHeight > x.clientHeight + 1;
    for (const x of [people, up]) if (x) { x.classList.remove("tight"); if (wide && over(x)) x.classList.add("tight"); }
    // Fælles opgaver: først tættere rækker, derefter skjules de seneste kommende opgaver (hele listen ses med pilen).
    const cl = m.querySelector(".chcard .chlist");
    if (cl && this._glas()) {
      cl.classList.remove("tight");
      cl.querySelectorAll("[data-off]").forEach((x) => { x.hidden = false; x.removeAttribute("data-off"); });
      if (wide && over(cl)) cl.classList.add("tight");
      const soon = wide ? [...cl.querySelectorAll(".chrow.soon")] : [];
      while (soon.length && over(cl)) { const x = soon.pop(); x.hidden = true; x.setAttribute("data-off", ""); }
      const first = cl.querySelector(".chrow.soon");
      if (first && first.hidden && first.previousElementSibling && !first.previousElementSibling.classList.contains("chrow")) { first.previousElementSibling.hidden = true; first.previousElementSibling.setAttribute("data-off", ""); }
    }
    // Pilen nederst i "I dag" viser, at listen kan rulles; den forsvinder, når man er i bund.
    const down = m.querySelector(".pdown");
    if (down && people) {
      const show = () => { down.hidden = people.scrollHeight - people.clientHeight - people.scrollTop < 8; };
      people.onscroll = show;
      show();
    }
    if (!up) return;
    const more = up.parentElement.querySelector(".umore");
    up.querySelectorAll("[data-off]").forEach((x) => { x.hidden = false; x.removeAttribute("data-off"); });
    more.hidden = true;
    if (!wide || !over(up)) return;
    more.hidden = false;
    const rows = [...up.querySelectorAll(".uitem")];
    const off = (x) => { x.hidden = true; x.setAttribute("data-off", ""); };
    let n = 0;
    while (rows.length > 1 && over(up)) {
      const x = rows.pop();
      const wk = x.previousElementSibling;
      off(x);
      n++;
      if (wk && wk.classList.contains("week")) off(wk);
    }
    more.textContent = `+ ${n} mere`;
  }

  _initialPage() {
    if (this._pageChosen || !this._hass) return;
    this._pageChosen = true;
    const people = this._config.people;
    const hash = decodeURIComponent((location.hash || "").replace("#", "")).toLowerCase();
    const byHash = hash && people.find((p) => p.name.toLowerCase() === hash || p.key.toLowerCase() === hash);
    if (this._fon()) return void (this._meKey = byHash ? byHash.key : null);
    if (byHash) return this._openPage(byHash.key, true);
    const uname = (this._hass.user && this._hass.user.name || "").toLowerCase();
    const byUser = uname && people.find((p) => (p.user || "").toLowerCase() === uname);
    if (byUser) this._openPage(byUser.key, true);
  }

  /* ---------- Affald ---------- */

  _wasteOn(day) {
    const out = [];
    const key = `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`;
    for (const t of (this._config.waste && this._config.waste.types) || [])
      if ((t.dates || []).includes(key)) out.push({ kind: "waste", title: t.name, icon: t.icon || "mdi:trash-can-outline", image: t.image, color: t.color || "#666", allDay: true, start: day, end: addDays(day, 1), people: [] });
    return out;
  }

  _wasteIcon(w, size) {
    if (w.image) return `<img class="wimg" alt="" src="${esc(w.image)}" style="width:${size || 18}px;height:${size || 18}px">`;
    return `<span class="wlogo" style="background:${esc(w.color)};${size ? `width:${size}px;height:${size}px;--mdc-icon-size:${Math.round(size * 0.62)}px` : ""}"><ha-icon icon="${esc(w.icon)}"></ha-icon></span>`;
  }

  // v1.56: dagens citat i toppen vises kun, hvis det kan stå pænt på højst to linjer ved siden af chipsene.
  _fitTop() {
    const h = this.shadowRoot && this.shadowRoot.querySelector("header.top");
    if (!h) return;
    // Er der ikke plads til chipsene på én linje, rykkes de ned på en linje for sig selv.
    h.classList.remove("hwrap", "f1", "f2", "f3", "f4");
    // v1.70: vejret står i toppen; ved mange chips vises færre dage, så intet bryder om.
    if (h.querySelector(".hw")) {
      for (const f of ["f1", "f2", "f3", "f4"]) {
        if (h.scrollWidth <= h.clientWidth + 1) break;
        h.classList.add(f);
      }
      return;
    }
    const row = h.querySelector(".bannerrow");
    if (row && getComputedStyle(row).display === "flex") {
      const need = [...row.children].filter((c) => !c.classList.contains("bquote")).reduce((a, c) => a + c.offsetWidth + 12, 0);
      if (need > row.clientWidth + 12) h.classList.add("hwrap");
    }
    const q = h.querySelector(".bquote");
    if (!q || h.classList.contains("hwrap")) return;
    q.classList.remove("qoff");
    const t = q.querySelector(".qline");
    if (!t) return;
    if (t.clientWidth < 240 || t.scrollHeight > t.clientHeight + 2) q.classList.add("qoff");
  }

  _wasteBanner(today) {
    const w = this._config.waste;
    if (!w) return "";
    const n = w.days_before ?? 2;
    const words = ["i dag", "i morgen", "i overmorgen"];
    let html = "";
    // v1.56: flere tømninger samme dag samles i én chip, så toppen ikke fyldes op.
    for (let i = 0; i <= n; i++) {
      const list = this._wasteOn(addDays(today, i));
      if (!list.length) continue;
      const when = words[i] || `om ${i} dage`;
      const icons = `<span class="wicons">${list.map((e) => this._wasteIcon(e, 40)).join("")}</span>`;
      html += list.length === 1
        ? `<div class="wchip">${icons}<div><b>${esc(list[0].title)}</b><span>tømmes ${when}</span></div></div>`
        : `<div class="wchip">${icons}<div><b>Tømning ${when}</b><span>${list.map((e) => esc(e.title)).join(" · ")}</span></div></div>`;
    }
    return html;
  }

  /* ---------- Energi ---------- */

  _energyEntities() {
    const e = this._config.energy || {};
    const u = e.usage || {};
    return [e.price, u.day_total, u.year_total, ...this._cars().flatMap((c) => Object.values(c)), ...Object.values(e.charger || {}), ...Object.values((e.charger || {}).monta || {}), ...Object.values(e.heat || {}), ...Object.values(e.water || {})].filter((x) => typeof x === "string" && x.includes("."));
  }

  _num(id) {
    const v = parseFloat(this._st(id)?.state);
    return Number.isFinite(v) ? v : null;
  }

  _kr(v) {
    return v == null ? "–" : v.toFixed(2).replace(".", ",");
  }

  _priceColor(p, lo, hi) {
    const t = hi > lo ? Math.min(1, Math.max(0, (p - lo) / (hi - lo))) : 0.5;
    return `hsl(${Math.round(125 * (1 - t))} 62% 46%)`;
  }

  // v1.82: på vægskærmen er kun de billigste og de dyreste timer farvede.
  _priceBand(p, lo, hi) {
    const t = hi > lo ? (p - lo) / (hi - lo) : 0.5;
    return t < 0.24 ? " lo" : t > 0.76 ? " hi" : "";
  }

  // Vandrette linjer ved hver hele krone (uden tal).
  _kLines(hi) {
    if (!(hi > 1)) return "";
    let out = "";
    for (let k = 1; k <= Math.floor(hi); k++) out += `<b style="bottom:${(k / hi) * 100}%"></b>`;
    return `<div class="klines" aria-hidden="true">${out}</div>`;
  }

  _renderPrice() {
    const cfg = this._config.energy || {};
    const st = this._st(cfg.price);
    if (!st) return `<div class="card grow"><div class="chead"><h2>Elpris</h2></div><div class="empty">Ingen pris-sensor (energy.price).</div></div>`;
    const a = st.attributes;
    const rows = [...(a.raw_today || []), ...(a.tomorrow_valid ? a.raw_tomorrow || [] : [])].map((r) => ({ t: new Date(r.hour), p: Number(r.price) + this._extra() }));
    const now = new Date();
    const step = rows.length > 1 ? rows[1].t - rows[0].t : 3600000;
    const nowIdx = rows.findIndex((r) => now >= r.t && now - r.t < step);
    const prices = rows.map((r) => r.p);
    const lo = Math.min(...prices), hi = Math.max(...prices);
    const cur = Number(a.current_price ?? st.state) + this._extra();
    const fon = this._fon(), calm = this._calm();
    const fut = rows.filter((r, i) => i >= nowIdx);
    const cheapest = fut.length ? fut.reduce((m, r) => (r.p < m.p ? r : m)) : null;
    const dayLbl = (d) => (sameDay(d, now) ? "" : "i morgen ");
    const perHour = Math.round(3600000 / step) || 1;
    const bars = rows
      .map((r, i) => {
        const h = hi > 0 ? Math.max(3, (r.p / hi) * 100) : 0;
        const lbl = r.t.getMinutes() === 0 && r.t.getHours() % (rows.length > 30 * perHour ? 6 : 3) === 0 ? `<span class="bl">${r.t.getHours() === 0 && i > 0 ? DAY_SHORT[r.t.getDay()] : pad(r.t.getHours())}</span>` : "";
        const sel = this._pSel === r.t.getTime();
        const edge = i < 3 ? "l" : i > rows.length - 4 ? "r" : "";
        const tag = sel ? `<span class="seltag ${edge}">kl. ${pad(r.t.getHours())}${r.t.getMinutes() ? `.${pad(r.t.getMinutes())}` : ""} · <b>${this._kr(r.p)} kr.</b></span>` : i === nowIdx ? '<span class="nowtag">Nu</span>' : "";
        return `<div class="bar ${i < nowIdx ? "past" : ""} ${i === nowIdx ? "now" : ""} ${sel ? "sel" : ""}${fon ? (r === cheapest ? " best" : "") : calm ? this._priceBand(r.p, lo, hi) : ""}" data-pbar="${r.t.getTime()}" role="button" tabindex="0" aria-label="${DAY_LONG[r.t.getDay()]} kl. ${hm(r.t)}: ${this._kr(r.p)} kr." title="${hm(r.t)} ${this._kr(r.p)} kr."><i style="height:${h}%${calm ? "" : `;background:${this._priceColor(r.p, lo, hi)}`}"></i>${tag}${lbl}</div>`;
      })
      .join("");
    const mm = (m) => (m && m.price != null ? `${this._kr(Number(m.price) + this._extra())} <small>kl. ${pad(new Date(m.hour).getHours())}</small>` : "–");
    const tomorrow = a.tomorrow_valid
      ? `<div class="pstat"><span>I morgen lav / høj</span><b>${mm(a.tomorrow_min)} / ${mm(a.tomorrow_max)}</b></div>`
      : `<div class="pstat"><span>I morgen</span><b class="muted">Priser kommer ca. kl. 13</b></div>`;
    return `<div class="card grow pricecard">
      <div class="chead"><h2>Elpris</h2><span class="sub">kr./kWh inkl. tariffer og afgifter${this._extra() ? " samt tillæg" : ""}</span></div>
      <div class="ptop">
        <div class="prnow"><span class="eyebrow">Pris nu</span><div class="pbig"${calm ? "" : ` style="color:${this._priceColor(cur, lo, hi)}"`}>${this._kr(cur)}<small>kr.</small></div></div>
        <div class="pstats">
          <div class="pstat"><span>I dag lav / høj</span><b>${mm(a.today_min)} / ${mm(a.today_max)}</b></div>
          ${tomorrow}
          ${cheapest ? `<div class="pstat good"><span>Billigst herfra</span><b>${dayLbl(cheapest.t)}kl. ${hm(cheapest.t)} · ${this._kr(cheapest.p)}</b></div>` : ""}
        </div>
      </div>
      <div class="chart pchart">${this._kLines(hi)}${bars}</div>
    </div>`;
  }

  _renderPriceMini() {
    const cfg = this._config.energy || {};
    const st = this._st(cfg.price);
    if (!st) return "";
    const a = st.attributes;
    const rows = (a.raw_today || []).map((r) => ({ t: new Date(r.hour), p: Number(r.price) + this._extra() }));
    if (!rows.length) return "";
    const now = new Date();
    const step = rows.length > 1 ? rows[1].t - rows[0].t : 3600000;
    const nowIdx = rows.findIndex((r) => now >= r.t && now - r.t < step);
    const ps = rows.map((r) => r.p);
    const lo = Math.min(...ps), hi = Math.max(...ps);
    const cur = Number(a.current_price ?? st.state) + this._extra();
    const fut = rows.filter((r, i) => i >= nowIdx);
    const cheap = fut.length ? fut.reduce((m, r) => (r.p < m.p ? r : m)) : null;
    const calm = this._calm();
    const bars = rows.map((r, i) => `<div class="bar ${i < nowIdx ? "past" : ""} ${i === nowIdx ? "now" : ""}${calm ? this._priceBand(r.p, lo, hi) : ""}"><i style="height:${Math.max(4, (r.p / hi) * 100)}%${calm ? "" : `;background:${this._priceColor(r.p, lo, hi)}`}"></i></div>`).join("");
    return `<button class="card mini-price" data-page="energy">
      <div class="chead"><h2>Elpris</h2></div>
      <div class="mp-row"><div class="pbig sm"${calm ? "" : ` style="color:${this._priceColor(cur, lo, hi)}"`}>${this._kr(cur)}<small>kr./kWh</small></div>
      ${cheap ? `<div class="mp-cheap">Billigst resten af dagen<b>kl. ${hm(cheap.t)} · ${this._kr(cheap.p)} kr.</b></div>` : ""}</div>
      <div class="chart minichart">${this._kLines(hi)}${bars}</div>
    </button>`;
  }

  _cars() {
    const e = this._config.energy || {};
    return [e.car, ...(e.cars || [])].filter((c) => c && typeof c === "object");
  }

  _isCharging(c) {
    const st = String(this._st(c.charging_state)?.state || "").toLowerCase().replace(/^charge_state_/, "");
    return st === "charging" || this._st(c.charging)?.state === "on";
  }

  _carChip() {
    return this._cars().map((c, i) => this._carChipOne(c, i)).join("");
  }

  _carChipOne(c, i) {
    const soc = this._num(c.battery);
    const range = this._num(c.range);
    const charging = this._isCharging(c);
    if (soc == null && c.status && /waiting|empty_snapshots/i.test(this._st(c.status)?.state || ""))
      return `<button class="qchip-top" data-page="energy"><ha-icon icon="mdi:car-side"></ha-icon><div><b>–</b><span>${esc(c.name || "Bil")} · venter på data</span></div></button>`;
    if (soc == null) return ""; // v1.59: skjul chippen når batteriet er utilgængeligt (ingen "– %").
    return `<button class="qchip-top" data-page="energy"><ha-icon icon="${charging ? "mdi:car-electric" : "mdi:car-side"}"></ha-icon>
      <div><b>${soc ?? "–"} %</b><span>${esc(c.name || "Bil")}${range != null ? ` · ${Math.round(range)} km` : ""}${charging ? " · lader" : ""}</span></div></button>`;
  }

  // v1.91: varme i bilen. Bilens egen måltemperatur bruges, og knappen skifter til Stop, mens varmen kører.
  _carHeat(c) {
    const st = this._st(c.climate)?.state;
    if (!st) return "";
    if (st === "unavailable" || st === "unknown") return `<button class="hbtn carheat" disabled>Bilen svarer ikke</button>`;
    const on = st !== "off";
    return this._act(on ? "Stop varme" : "Start varme", () => this._carHeatSvc(c, on), null, `carheat ${on ? "" : "go"}`);
  }

  _carHeatSvc(c, on) {
    if (this._chBusy) return; // hvert tryk er et kald til bilen, og producenten har et loft pr. time
    this._chBusy = true;
    return this._hass
      .callService("climate", on ? "turn_off" : "turn_on", { entity_id: c.climate })
      .catch((e) => {
        console.warn("Familietavle: bilvarme", e);
        this._toast(`Varmen kunne ikke ${on ? "stoppes" : "startes"}. Bilen svarede: ${(e && e.message) || e}`);
      })
      .finally(() => { this._chBusy = false; });
  }

  _renderCar(c, n) {
    if (!c) return "";
    const s = (id) => this._st(id)?.state;
    const soc = this._num(c.battery);
    const limit = this._num(c.limit);
    const range = this._num(c.range);
    const odo = this._num(c.odometer);
    const tr = s(c.tracker);
    const where = tr === "home" ? "Hjemme" : tr === "not_home" ? "Ude" : tr && !["unknown", "unavailable"].includes(tr) ? tr : "Ukendt";
    const CS = { readyforcharging: "Klar til opladning", notreadyforcharging: "Ikke klar til opladning", chargepurposereachedandconservation: "Færdig, holder ladning", chargepurposereachedandnotconservationcharging: "Færdig", discharging: "Aflader", off: "Lader ikke", charging: "Lader", connect_cable: "Kabel ikke sat i", ready_for_charging: "Klar til opladning", conserving: "Holder ladning", not_ready_for_charging: "Ikke klar til opladning", charging_completed: "Færdig", error: "Fejl" };
    // v1.57: Cupra/VW EU Data Act skriver fx "charge_state_not_ready_for_charging" – præfikset fjernes, så teksten bliver dansk.
    const csRaw0 = s(c.charging_state);
    const csRaw = csRaw0 && !["unknown", "unavailable"].includes(csRaw0) ? String(csRaw0).replace(/^charge_?state_?/i, "") : null;
    const cs = csRaw && CS[String(csRaw).toLowerCase().replace(/[_\s]/g, "")] ? String(csRaw).toLowerCase().replace(/[_\s]/g, "") : csRaw;
    const pw = this._num(c.charging_power);
    const ttf = s(c.time_to_full);
    const ttfNum = ttf != null && /^\d+(\.\d+)?$/.test(String(ttf)) ? Number(ttf) : null;
    const ttfDate = ttfNum != null ? (ttfNum > 0 ? new Date(Date.now() + ttfNum * 60000) : null) : ttf && !["unknown", "unavailable"].includes(ttf) ? new Date(ttf) : null;
    const ttfTxt = ttfDate && !isNaN(ttfDate) ? `Fuld kl. ${hm(ttfDate)}` : "";
    const clim = s(c.climate);
    const target = this._st(c.climate)?.attributes?.temperature;
    const open = [["doors", "døre"], ["windows", "vinduer"], ["trunk", "bagagerum"], ["hood", "motorhjelm"]].filter(([k]) => s(c[k]) === "on").map(([, n]) => n);
    const lockSt = this._st(c.lock);
    const locked = lockSt ? (lockSt.attributes.device_class === "lock" || c.lock_off_is_locked ? lockSt.state === "off" : lockSt.state === "on") : false;
    const stat = c.status ? s(c.status) : null;
    const waiting = stat && /waiting|empty_snapshots/i.test(stat) && soc == null;
    const fact = (icon, label, val, warn) => `<div class="fact ${warn ? "warn" : ""}"><ha-icon icon="${icon}"></ha-icon><div><span>${label}</span><b>${esc(val)}</b></div></div>`;
    if (waiting)
      return `<div class="card">
      <div class="chead"><h2>${esc(c.name || "Bil")}</h2><span class="sub">Venter på data</span></div>
      <div class="empty">Bilen er forbundet. De første data kommer, når producentens dataportal leverer dem (kan tage op til 1–3 døgn).</div>
    </div>`;
    return `<div class="card car${n}">
      <div class="chead"><h2>${esc(c.name || "Bil")}${c.plate ? ` <span class="plate">${esc(String(c.plate).toUpperCase().replace(/^([A-ZÆØÅ]{2})\s?(\d{2})\s?(\d{3})$/, "$1 $2 $3"))}</span>` : ""}</h2>${c.tracker ? `<span class="pos ${tr === "home" ? "home" : ""}"><ha-icon icon="mdi:map-marker"></ha-icon>${esc(where)}</span>` : ""}</div>
      <div class="carbat">
        <div><span class="eyebrow">Batteri</span><div class="bigv">${soc ?? "–"}<small>%</small></div></div>
        <div><span class="eyebrow">Rækkevidde</span><div class="bigv">${range != null ? Math.round(range) : "–"}<small>km</small></div></div>
      </div>
      <div class="batbar"><i style="width:${soc ?? 0}%"></i>${limit != null ? `<b style="left:${limit}%"></b>` : ""}</div>
      ${c.limit ? `<div class="sub batsub">Ladegrænse ${limit ?? "–"} %</div>` : ""}
      <div class="facts">
        ${fact(cs === "charging" ? "mdi:battery-charging" : "mdi:ev-plug-type2", "Opladning", (CS[cs] || (cs ? cs.charAt(0).toUpperCase() + cs.slice(1).replace(/_/g, " ") : "–")) + (pw ? ` · ${pw.toFixed(1).replace(".", ",")} kW` : "") + (ttfTxt ? ` · ${ttfTxt}` : ""))}
        ${!c.lock ? "" : fact(locked ? "mdi:lock" : "mdi:lock-open-variant", "Lås", locked ? "Låst" : "Ulåst", !locked)}
        ${!(c.doors || c.windows || c.trunk || c.hood) ? "" : fact("mdi:car-door", "Døre og vinduer", open.length ? "Åben: " + open.join(", ") : "Alt lukket", open.length)}
        ${!c.climate ? "" : fact("mdi:air-conditioner", "Klima", clim && clim !== "off" && clim !== "unavailable" ? `Tændt${target ? ` · ${target} °C` : ""}` : "Slukket")}
        ${fact("mdi:counter", "Kilometerstand", odo != null ? Math.round(odo).toLocaleString("da-DK") + " km" : "–")}
        ${this._carHeat(c)}
      </div>
    </div>`;
  }

  _renderCharger() {
    const z = (this._config.energy || {}).charger;
    if (!z) return "";
    const MODE = { disconnected: "Ingen bil tilsluttet", connected_requesting: "Bil tilsluttet, venter", connected_charging: "Lader", connected_finished: "Færdig med at lade", unknown: "Ukendt" };
    const m = this._st(z.mode)?.state;
    const w = this._num(z.power);
    const kw = w != null ? (z.power_unit === "kW" ? w : w / 1000) : null;
    const sess = this._num(z.session);
    const tot = this._num(z.total);
    const online = this._st(z.online)?.state;
    // v1.68: laderens egen tilstand kan blive hængende på "lader", efter at bilen er færdig. Er der ingen effekt,
    // og melder Monta heller ikke ladning, så lader den ikke.
    const mst = z.monta ? this._st(z.monta.state)?.state : null;
    const stuck = m === "connected_charging" && kw != null && kw < 0.05 && !!mst && !["busy-charging", "unknown", "unavailable"].includes(mst);
    const charging = m === "connected_charging" && !stuck;
    const label = stuck ? (sess ? "Færdig, kabel sidder i" : "Tilsluttet, lader ikke") : MODE[m] || (m || "–").replace(/_/g, " ");
    return `<div class="card">
      <div class="chead"><h2>${esc(z.name || "Lader")}</h2><span class="sub">${online === "off" ? "Offline" : esc(z.note || "")}</span></div>
      <div class="charger ${charging ? "on" : ""}">
        <span class="hico"><ha-icon icon="${charging ? "mdi:ev-station" : "mdi:ev-plug-type2"}"></ha-icon></span>
        <div class="htxt"><div class="hname">${esc(label)}</div><div class="hsub">${charging && kw != null ? `${kw.toFixed(1).replace(".", ",")} kW · ` : ""}Denne opladning ${sess != null ? sess.toFixed(1).replace(".", ",") : "–"} kWh</div></div>
      </div>
      ${this._renderMonta(z.monta)}
      <div class="sub" style="margin-top:8px">Måler i alt: ${tot != null ? Math.round(tot).toLocaleString("da-DK") : "–"} kWh</div>
    </div>`;
  }

  // v1.60: start/stop af ladning via Monta-integrationen (nickknissen/hass-monta). Laderen styres af Monta (OCPP),
  // så tavlen bruger Montas switch, aldrig laderens egen integration. Start og stop spørger altid først.
  _renderMonta(mo) {
    if (!mo || !mo.switch) return "";
    const sw = this._st(mo.switch);
    const st = mo.state ? this._st(mo.state)?.state : null;
    const plug = mo.plug ? this._st(mo.plug)?.state : null;
    const TXT = {
      available: "Klar", busy: "Optaget", "busy-charging": "Lader", "busy-non-charging": "Tilsluttet, lader ikke",
      "busy-scheduled": "Venter på planlagt ladning", "busy-non-released": "Færdig, kabel ikke frigivet", "busy-blocked": "Blokeret",
      "busy-reserved": "Reserveret", passive: "Passiv", error: "Fejl", disconnected: "Offline", other: "Ukendt",
    };
    const unav = !sw || sw.state === "unavailable" || sw.state === "unknown" || st === "disconnected" || st === "error";
    const open = sw && sw.state === "on";
    const noCar = plug === "off";
    // v1.60.1: starter via API bogføres privat i Monta. Firmabilen lader via Montas laderegel (betalt af firmaet),
    // så Start hedder "privat", og "Lad privat nu" afbryder en ventende/kørende regel-session og starter en privat (via script).
    const lbl = mo.label || "Start ladning – privat";
    const priv = mo.private_script;
    const btns = [];
    if (unav) btns.push(`<button class="hbtn" disabled>Monta svarer ikke</button>`);
    else if (open) {
      if (priv)
        btns.push(this._act(mo.private_label || "Lad privat nu", () => this._runEntity(priv),
          mo.private_confirm || "Stop den nuværende ladning og start en privat ladning i stedet? Brug kun dette til en privat bil – firmabilen mister ellers refusionen.", "go"));
      btns.push(this._act(st === "busy-scheduled" ? "Annullér planlagt ladning" : "Stop ladning", () => this._montaSvc("turn_off", mo.switch),
        st === "busy-scheduled" ? "Annullér den planlagte ladning?" : "Stop ladningen af bilen?"));
    } else if (noCar) btns.push(`<button class="hbtn" disabled>Ingen bil tilsluttet</button>`);
    else btns.push(this._act(lbl, () => this._montaSvc("turn_on", mo.switch), mo.confirm || "Start en privat ladning nu?", "go"));
    return `<div class="sub" style="margin-top:10px">Monta: ${esc(TXT[st] || (st || "–"))}${noCar ? " · ingen bil" : ""}</div>
      <div class="hacts" style="margin-top:8px">${btns.join("")}</div>${mo.note ? `<div class="sub mnote" style="margin-top:6px">${esc(this._montaNote(mo, st, noCar))}</div>` : ""}`;
  }

  // v1.68: noten om nattens laderegel følger, om reglen faktisk er klar. Tidspunkt og betaler læses af noten i
  // dashboardet ("… kl. 22.30 (Firma)"). Uden et tidspunkt vises noten uændret.
  _montaNote(mo, st, noCar) {
    const m = /kl\.?\s*(\d{1,2})[.:](\d{2})/i.exec(mo.note);
    if (!m) return mo.note;
    const at = `${pad(Number(m[1]))}.${m[2]}`;
    const who = (/\(([^()]+)\)\s*$/.exec(mo.note) || [])[1];
    const pay = who ? ` (${who})` : "";
    if (st === "busy-scheduled") return `Klar: lader kl. ${at} via Monta-reglen${pay}`;
    if (noCar) return `Sæt firmabilen til før kl. ${at}${pay}`;
    if (st !== "busy-charging" && st !== "busy-non-charging") return mo.note;
    const start = this._montaStart(mo);
    if (start == null) return mo.note;
    const mins = Number(m[1]) * 60 + Number(m[2]);
    const d = new Date(start);
    const since = (d.getHours() * 60 + d.getMinutes() - mins + 1440 + 2) % 1440; // 2 min. slør: Monta aflæses hvert 2. minut
    const scr = Date.parse(this._st(mo.private_script)?.attributes.last_triggered || 0) || 0;
    const byHand = scr && start - scr > -60000 && start - scr < 600000;
    if (since < (Number(mo.rule_hours) || 8) * 60 && !byHand) return `Ladet via Monta-reglen kl. ${at}${pay}`;
    return `Nattens regel kører ikke, der er ladet manuelt. Sæt kablet i firmabilen for at bruge den.`;
  }

  // Hvornår startede den ladning, der er i gang (eller sat på pause)? Læses i historikken én gang pr. tilstandsskift.
  // null = ukendt endnu; så vises noten fra dashboardet.
  _montaStart(mo) {
    const s = this._st(mo.state);
    const key = s.state + s.last_changed;
    const c = this._mtS;
    // Et tomt svar gemmes kun i 5 minutter, så der spørges igen.
    if (c && c.key === key && (c.start != null || Date.now() - c.at < 300000)) return c.start;
    this._mtS = { key, start: c ? c.start : null, at: Date.now() };
    const from = new Date(Date.now() - 48 * 3600000).toISOString();
    // Uden end_time svarer Home Assistant kun med det første døgn efter "from".
    const to = encodeURIComponent(new Date().toISOString());
    Promise.resolve(this._hass.callApi("GET", `history/period/${from}?filter_entity_id=${mo.state}&end_time=${to}&minimal_response&no_attributes`))
      .then((res) => {
        const on = (x) => x === "busy-charging" || x === "busy-non-charging";
        let start = null;
        for (const x of (res && res[0]) || []) {
          if (x.state === "unavailable" || x.state === "unknown") continue;
          if (!on(x.state)) start = null;
          else if (start == null && x.state === "busy-charging") start = Date.parse(x.last_changed);
        }
        if (this._mtS.key !== key) return;
        this._mtS.start = start;
        this._render();
      })
      .catch(() => {});
    return this._mtS.start;
  }

  _montaSvc(service, id) {
    return this._hass.callService("switch", service, { entity_id: id }).catch((e) => {
      console.warn("Familietavle: Monta", service, e);
      this._toast(service === "turn_on" ? "Ladningen kunne ikke startes. Monta svarede: " + ((e && e.message) || e) : "Ladningen kunne ikke stoppes. Monta svarede: " + ((e && e.message) || e));
    });
  }

  _extra() {
    return Number((this._config.energy || {}).extra_per_kwh) || 0;
  }

  _pricesFor(dateStr) {
    this._priceHist = this._priceHist || {};
    if (dateStr in this._priceHist) return this._priceHist[dateStr];
    this._priceHist[dateStr] = null;
    const cfg = this._config.energy || {};
    const [y, m, d] = dateStr.split("-").map(Number);
    const start = new Date(y, m - 1, d - 1, 12).toISOString();
    const end = new Date(y, m - 1, d + 1).toISOString();
    this._hass
      .callApi("GET", `history/period/${start}?end_time=${encodeURIComponent(end)}&filter_entity_id=${cfg.price}`)
      .then((res) => {
        const out = {};
        const rows = (res && res[0]) || [];
        for (const st of rows)
          for (const r of [...((st.attributes && st.attributes.raw_today) || []), ...((st.attributes && st.attributes.raw_tomorrow) || [])]) {
            const t = new Date(r.hour);
            if (t.getFullYear() === y && t.getMonth() === m - 1 && t.getDate() === d) out[t.getHours()] = Number(r.price) + this._extra();
          }
        // v1.49: Energi Data Service gemmer ikke raw_today i historikken. Brug i stedet sensorens tilstand,
        // som skifter hver time til den aktuelle pris. Timer uden skift får prisen fra timen før.
        if (!Object.keys(out).length) {
          const dayStart = new Date(y, m - 1, d).getTime();
          let cur = null;
          const pts = rows
            .map((st) => [Date.parse(st.last_changed || st.last_updated), Number(st.state)])
            .filter((x) => isFinite(x[0]) && isFinite(x[1]))
            .sort((a, b) => a[0] - b[0]);
          let k = 0;
          for (let h = 0; h < 24; h++) {
            const start = dayStart + h * 3600000;
            const end = start + 3600000;
            while (k < pts.length && pts[k][0] < start - 30000) cur = pts[k++][1];
            // kvartersprisen: gennemsnit af skiftene i timen (ellers prisen fra før)
            const inHour = [];
            while (k < pts.length && pts[k][0] < end - 30000) inHour.push((cur = pts[k++][1]));
            const v = inHour.length ? inHour.reduce((a, b) => a + b, 0) / inHour.length : cur;
            if (v != null) out[h] = v + this._extra();
          }
          if (Object.keys(out).length < 20) for (const h of Object.keys(out)) delete out[h];
        }
        this._priceHist[dateStr] = Object.keys(out).length ? out : false;
        this._render();
      })
      .catch(() => {
        this._priceHist[dateStr] = false;
      });
    return null;
  }

  _renderUsage() {
    const u = (this._config.energy || {}).usage;
    if (!u) return "";
    const tot = this._st(u.day_total);
    if (!tot) return "";
    const date = tot.attributes.metering_date;
    const hours = [];
    for (let h = 0; h < 24; h++) hours.push(this._num(`${u.hourly_prefix}${h}_${h + 1}`));
    const prices = date ? this._pricesFor(date) : false;
    let cost = null;
    const fixedM = Number((this._config.energy || {}).fixed_per_month) || 0;
    if (prices && date) {
      const [yy, mo] = date.split("-").map(Number);
      cost = hours.reduce((sum, kwh, h) => sum + (kwh || 0) * (prices[h] || 0), 0) + fixedM / new Date(yy, mo, 0).getDate();
    }
    const max = Math.max(...hours.map((x) => x || 0), 0.1);
    const d = date ? new Date(date + "T12:00:00") : null;
    const dayTxt = d ? `${DAY_LONG[d.getDay()]} ${d.getDate()}. ${MONTH_SHORT[d.getMonth()]}` : "";
    const year = this._num(u.year_total);
    const two = !!(this._config.energy || {}).water; // v1.73: Vand står ved siden af, så teksterne er kortere
    const bars = hours.map((k, h) => `<div class="bar use"><i style="height:${Math.max(2, ((k || 0) / max) * 100)}%"></i>${h % 6 === 0 ? `<span class="bl">${pad(h)}</span>` : ""}</div>`).join("");
    return `<div class="card usage">
      <div class="chead"><h2>${two ? "Elforbrug" : "Forbrug"}</h2>${this._staleTag(date, 96) || `<span class="sub">${two ? "1–3 døgn forsinket" : "Fra Eloverblik, 1–3 døgn forsinket"}</span>`}</div>
      <div class="ustats">
        <div class="pstat"><span>${two ? esc(dayTxt.replace(/^(.)(..)\S*/, (m, a, b) => `${a.toUpperCase()}${b}.`)) : `Brugt ${esc(dayTxt)}`}</span><b>${this._num(u.day_total)?.toFixed(1).replace(".", ",") ?? "–"} kWh</b></div>
        <div class="pstat"><span>${two ? "Pris, ca." : `Pris for dagen, ca.${fixedM ? " inkl. abonnement" : ""}`}</span><b>${cost != null ? `${Math.round(cost).toLocaleString("da-DK")} kr.` : prices === false ? "Ingen prisdata" : "Beregner …"}</b></div>
        <div class="pstat"><span>I år</span><b>${year != null ? Math.round(year).toLocaleString("da-DK") : "–"} kWh</b></div>
      </div>
      <div class="chart usechart">${bars}</div>
    </div>`;
  }

  _renderHeat() {
    const h = (this._config.energy || {}).heat;
    if (!h) return "";
    const n = (id) => this._num(id);
    const nf = (v, d) => (v == null ? "–" : v.toLocaleString("da-DK", { minimumFractionDigits: d, maximumFractionDigits: d }));
    const day = n(h.energy_day), exp = n(h.expected_energy_day), vol = n(h.volume_day);
    const sup = n(h.supply), ret = n(h.return), eret = n(h.expected_return), dt = n(h.delta_t);
    const pen = this._st(h.penalty)?.state === "on";
    // v1.68: "gebyr" fra integrationen betyder kun, at returen er over målet. Koster det 0 kr. i årets estimat, er det ikke en advarsel.
    const fee = n(h.fee || String(h.penalty || "").replace(/^binary_sensor\.(.+)_gebyr_for_returtemperatur$/, "sensor.$1_estimeret_arlig_motivationsbonus_tillaeg"));
    const free = pen && fee === 0;
    const fc = n(h.forecast_year), bal = n(h.balance);
    const sy = this._st(h.synced)?.state;
    const syTxt = sy && !["unknown", "unavailable"].includes(sy) ? "Hentet " + this._ago(new Date(sy)) : "";
    const diff = day != null && exp ? Math.round(((day - exp) / exp) * 100) : null;
    const fact = (icon, label, val, warn) => `<div class="fact ${warn ? "warn" : ""}"><ha-icon icon="${icon}"></ha-icon><div><span>${label}</span><b>${esc(val)}</b></div></div>`;
    return `<div class="card heatcard">
      <div class="chead"><h2>${esc(h.name || "Fjernvarme")}</h2><span class="sub">${esc(syTxt)}</span></div>
      <div class="carbat">
        <div><span class="eyebrow">Seneste døgn</span><div class="bigv">${nf(day, 0)}<small>kWh</small></div></div>
        <div><span class="eyebrow">Gennemløb</span><div class="bigv">${nf(vol, 2)}<small>m³</small></div></div>
        ${diff != null ? `<div class="hdiff ${diff > 5 ? "up" : diff < -5 ? "down" : ""}"><span class="eyebrow">Mod forventet</span><b>${diff > 0 ? "+" : ""}${diff} %</b><span>${nf(exp, 0)} kWh</span></div>` : ""}
      </div>
      <div class="facts">
        ${fact("mdi:thermometer-chevron-up", "Fremløb", sup != null ? `${nf(sup, 1)} °C` : "–")}
        ${fact("mdi:thermometer-chevron-down", eret != null ? `Retur (mål ${nf(eret, 0)} °C)` : "Retur", ret != null ? `${nf(ret, 1)} °C` : "–", !free && ret != null && eret != null && ret > eret)}
        ${fact("mdi:delta", "Afkøling", dt != null ? `${nf(dt, 1)} °C` : "–")}
        ${fact(pen && !free ? "mdi:alert-circle-outline" : "mdi:check-circle-outline", "Motivationstarif", h.penalty ? (free ? "Over mål · 0 kr." : pen ? "Gebyr for høj retur" : "Intet gebyr") : "–", pen && !free)}
        ${fact("mdi:chart-line", "Årsprognose", fc != null ? `${Math.round(fc).toLocaleString("da-DK")} kWh` : "–")}
        ${fact("mdi:cash", "Restbeløb til faktura", bal != null ? `${nf(bal, 0)} kr.` : "–")}
      </div>
    </div>`;
  }

  // v1.73: vandforbrug (fx Aalborg Forsyning/Novafos via Watts). Dagssøjler fra langtidsstatistikken (statistic), tal fra sensorerne.
  _waterDays(stat) {
    this._wDays = this._wDays || { at: 0, list: null };
    const w = this._wDays;
    if (!stat || !this._hass.connection || Date.now() - w.at < 30 * 60000) return w.list;
    w.at = Date.now();
    const d0 = new Date();
    d0.setHours(0, 0, 0, 0);
    d0.setDate(d0.getDate() - 16);
    this._hass.connection
      .sendMessagePromise({ type: "recorder/statistics_during_period", start_time: d0.toISOString(), statistic_ids: [stat], period: "day", types: ["change"] })
      .then((r) => {
        const rows = (r && r[stat]) || [];
        w.list = rows
          .map((x) => ({ t: typeof x.start === "number" ? x.start : Date.parse(x.start), v: Number(x.change) }))
          .filter((x) => isFinite(x.t) && isFinite(x.v));
        this._render();
      })
      .catch((e) => {
        console.warn("Familietavle: vandstatistik", e);
        w.list = w.list || [];
      });
    return w.list;
  }

  _renderWater() {
    const w = (this._config.energy || {}).water;
    if (!w) return "";
    const n = (id) => this._num(id);
    const nf = (v, d) => (v == null ? "–" : v.toLocaleString("da-DK", { minimumFractionDigits: d, maximumFractionDigits: d }));
    const day = n(w.last_day);
    const untilS = this._st(w.data_until)?.state;
    const until = untilS && !isNaN(Date.parse(untilS)) ? new Date(untilS) : null;
    const today = startOfDay(new Date());
    // Den dag, dataene slutter, er ikke hel endnu. Seneste hele døgn er dagen før.
    const cut = until ? startOfDay(until) : today;
    const last = addDays(cut, -1);
    const dayTxt = !until ? "Seneste døgn" : sameDay(last, addDays(today, -1)) ? "I går" : `${DAY_LONG[last.getDay()].replace(/^(.)(..).*/, (m, a, b) => `${a.toUpperCase()}${b}.`)} ${last.getDate()}. ${MONTH_SHORT[last.getMonth()]}`;
    const upTxt = !until ? "" : sameDay(until, today) ? `Til kl. ${hm(until)}` : sameDay(until, addDays(today, -1)) ? "Til i går" : `Til ${until.getDate()}. ${MONTH_SHORT[until.getMonth()]}`;
    const old = until && Date.now() - until.getTime() > 72 * 3600e3; // normalt under et døgn; ældre betyder oftest, at login er udløbet
    const days = (this._waterDays(w.statistic) || []).filter((x) => x.t < cut.getTime()).slice(-14);
    const avg = days.length ? days.reduce((a, b) => a + b.v, 0) / days.length : null;
    const max = Math.max(...days.map((x) => x.v), 0.05);
    const bars = days
      .map((x, i) => {
        const d = new Date(x.t);
        const lab = i === 0 || i === days.length - 1 ? `<span class="bl ${i ? "end" : ""}">${d.getDate()}/${d.getMonth() + 1}</span>` : "";
        return `<div class="bar water"><i style="height:${Math.max(2, (x.v / max) * 100)}%"></i>${lab}</div>`;
      })
      .join("");
    const stat = (label, val) => `<div class="pstat"><span>${label}</span><b>${val}</b></div>`;
    return `<div class="card watercard">
      <div class="chead"><h2>${esc(w.name || "Vand")}</h2>${old ? `<span class="stale" title="Kilden er ikke opdateret"><ha-icon icon="mdi:clock-alert-outline"></ha-icon>${esc(upTxt)}</span>` : `<span class="sub">${esc(upTxt)}</span>`}</div>
      <div class="ustats">
        ${stat(esc(dayTxt), `${day != null ? Math.round(day * 1000).toLocaleString("da-DK") : "–"} liter`)}
        ${stat("Snit/døgn", `${avg != null ? Math.round(avg * 1000).toLocaleString("da-DK") : "–"} liter`)}
        ${stat("I år", `${nf(n(w.this_year), 0)} m³`)}
      </div>
      ${days.length ? `<div class="chart usechart waterchart">${bars}</div>` : ""}
    </div>`;
  }

  _renderEnergy() {
    this._hActions = [];
    // v1.65: højre side er to under-kolonner (biler | lader + fjernvarme) på brede skærme, så alt ses uden at rulle.
    // Under 1400 px er under-kolonnerne "display:contents", og siden opfører sig som før.
    return `<section class="col">${this._renderPrice()}<div class="uwrow ${this._config.energy?.water ? "two" : ""}">${this._renderUsage()}${this._renderWater()}</div></section>
      <section class="col eright"><div class="ecol">${this._cars().map((c, i) => this._renderCar(c, i)).join("")}</div><div class="ecol">${this._renderCharger()}${this._renderHeat()}</div></section>`;
  }

  /* ---------- Tjek ind ---------- */

  _ciCfg() {
    return this._config.checkin || null;
  }

  _ciP(key) {
    const c = this._ciCfg();
    return c && c.people && c.people[key] && c.people[key].points ? c.people[key] : null;
  }

  _ciEntities() {
    const c = this._ciCfg();
    if (!c || !c.people) return [];
    return Object.values(c.people).flatMap((p) => [p.points, p.done]).filter(Boolean);
  }

  _ciTasks(key) {
    return ((this._ciCfg() || {}).tasks || []).filter((t) => t.id && (!t.people || t.people.includes(key)));
  }

  // Format i input_text (max 255 tegn): dato|pligter|stribe|sidst|kl|humør|set|svar|quiz|brugt
  // humør = "h,b,o" (tal eller -), + "x" hvis skjult. svar = "hash.s;hash.n". brugt = "ÅÅÅÅ-UU:point" (indløst i ugen).
  _ciState(key) {
    const p = this._ciP(key);
    let st = (p && this._st(p.done)?.state) || "";
    if (["unknown", "unavailable"].includes(st)) st = "";
    const pend = (this._ciPend || {})[key];
    if (pend) {
      if (pend.v === st || Date.now() - pend.t > 15000) delete this._ciPend[key];
      else st = pend.v;
    }
    return st;
  }

  _ciRaw(key) {
    const [d, list, streak, last, at, mood, seen, ans, quiz, spent] = this._ciState(key).split("|");
    const today = ymd(new Date());
    const td = d === today;
    return {
      ids: td && list ? list.split(",").filter(Boolean) : [],
      streak: parseInt(streak, 10) || 0,
      last: last || "",
      at: last === today ? at || "" : "",
      mood: td ? mood || "" : "",
      seen: td ? seen || "" : "",
      ans: td && ans ? Object.fromEntries(ans.split(";").filter(Boolean).map((x) => x.split("."))) : {},
      quiz: td ? quiz || "" : "",
      spent: spent || "",
    };
  }

  _ciWrite(key, r) {
    const p = this._ciP(key);
    const ans = Object.entries(r.ans || {}).map(([h, v]) => `${h}.${v}`).join(";");
    const v = [ymd(new Date()), r.ids.join(","), r.streak, r.last, r.at, r.mood || "", r.seen || "", ans, r.quiz || "", r.spent || ""].join("|").slice(0, 255);
    this._ciPend = this._ciPend || {};
    this._ciPend[key] = { v, t: Date.now() };
    this._svc("input_text", "set_value", { entity_id: p.done, value: v });
  }

  _ciPoints(key) {
    const p = this._ciP(key);
    const pp = (this._ciPtsPend || {})[key];
    const cur = this._num(p.points);
    if (pp && (pp.v === cur || Date.now() - pp.t > 15000)) delete this._ciPtsPend[key];
    else if (pp) return pp.v;
    return cur;
  }

  _ciAdd(key, delta) {
    const p = this._ciP(key);
    if (!p || !delta) return;
    const v = Math.max(0, (this._ciPoints(key) || 0) + delta);
    this._ciPtsPend = this._ciPtsPend || {};
    this._ciPtsPend[key] = { v, t: Date.now() };
    this._svc("counter", "set_value", { entity_id: p.points, value: v });
  }

  _ciWeekKey(d = new Date()) {
    return `${d.getFullYear()}-${isoWeek(d)}`;
  }

  _ciSpentWeek(key) {
    const [wk, n] = (this._ciRaw(key).spent || "").split(":");
    return wk === this._ciWeekKey() ? parseInt(n, 10) || 0 : 0;
  }

  _ciDone(key) {
    return new Set(this._ciRaw(key).ids);
  }

  _ciStreak(key) {
    const r = this._ciRaw(key);
    const now = new Date();
    return r.last === ymd(now) || r.last === ymd(addDays(now, -1)) ? r.streak : 0;
  }

  _ciCheckIn(key) {
    const p = this._ciP(key);
    const r = this._ciRaw(key);
    const now = new Date();
    if (!p || r.last === ymd(now)) return;
    r.streak = r.last === ymd(addDays(now, -1)) ? r.streak + 1 : 1;
    r.last = ymd(now);
    r.at = hm(now);
    this._ciWrite(key, r);
    const pts = Number((this._ciCfg() || {}).checkin_points ?? 1);
    this._ciAdd(key, pts);
    this._ciCheer = "_in";
    clearTimeout(this._ciCheerT);
    this._ciCheerT = setTimeout(() => {
      this._ciCheer = null;
      this._render();
    }, 1600);
  }

  _ciWeekStart() {
    const d = startOfDay(new Date());
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d;
  }

  _ciWeek(key) {
    const p = this._ciP(key);
    const cur = p ? this._ciPoints(key) : null;
    if (cur == null) return null;
    const ws = this._ciWeekStart();
    const ck = p.points + "@" + ws.toISOString();
    this._ciStart = this._ciStart || {};
    if (!(ck in this._ciStart)) {
      this._ciStart[ck] = undefined;
      this._hass
        .callApi("GET", `history/period/${ws.toISOString()}?filter_entity_id=${p.points}&end_time=${new Date().toISOString()}`)
        .then((r) => {
          const first = r && r[0] && r[0][0];
          const v = first ? parseFloat(first.state) : NaN;
          this._ciStart[ck] = Number.isFinite(v) && new Date(first.last_changed || first.last_updated) <= ws ? v : 0;
          this._render();
        })
        .catch(() => (this._ciStart[ck] = 0));
    }
    const start = this._ciStart[ck];
    return start === undefined ? null : Math.max(0, cur - start + this._ciSpentWeek(key));
  }

  _ciToggle(key, id) {
    const p = this._ciP(key);
    const t = this._ciTasks(key).find((x) => x.id === id);
    if (!p || !t) return;
    const r = this._ciRaw(key);
    const done = new Set(r.ids);
    const pts = Number(t.points ?? 1);
    const had = done.has(id);
    if (had) done.delete(id);
    else done.add(id);
    r.ids = [...done];
    this._ciWrite(key, r);
    this._ciAdd(key, had ? -pts : pts);
    if (!had) {
      this._ciCheer = id;
      clearTimeout(this._ciCheerT);
      this._ciCheerT = setTimeout(() => {
        this._ciCheer = null;
        this._render();
      }, 1600);
    }
  }

  _ciStar(key) {
    if (!this._ciP(key)) return "";
    const w = this._ciWeek(key);
    const sk = this._ciStreak(key);
    return `<span class="star" title="Point i denne uge"><ha-icon icon="mdi:star"></ha-icon>${w == null ? "–" : w}</span>${sk > 1 ? `<span class="star fire" title="Dage i træk"><ha-icon icon="mdi:fire"></ha-icon>${sk}</span>` : ""}`;
  }

  /* Belønninger: point er en sparegris. Ugemålet tæller optjente point, også dem der er brugt. */
  _ciRewards() {
    return ((this._ciCfg() || {}).rewards || []).filter((r) => r && r.name && r.points > 0).sort((a, b) => a.points - b.points);
  }

  _ciRedeem(key, i) {
    const rw = this._ciRewards()[i];
    const pp = this._person(key);
    if (!rw || (this._ciPoints(key) || 0) < rw.points) return;
    this._confirm = {
      pin: true,
      confirm: `${pp ? pp.name : ""} vil bruge ${rw.points} point på «${rw.name}». ${this._config.adult_pin ? "En voksen skal taste koden." : "En voksen skal trykke Ja."}`,
      run: () => {
        const r = this._ciRaw(key);
        const wk = this._ciWeekKey();
        r.spent = `${wk}:${this._ciSpentWeek(key) + rw.points}`;
        this._ciWrite(key, r);
        this._ciAdd(key, -rw.points);
      },
    };
    this._render();
  }

  _renderRewards(key) {
    const list = this._ciRewards();
    const c = this._ciCfg() || {};
    if (!list.length && !c.shared_reward) return "";
    const bal = this._ciPoints(key) || 0;
    const rows = list
      .map((rw, i) => {
        const ok = bal >= rw.points;
        const pct = Math.min(100, Math.round((bal / rw.points) * 100));
        return `<div class="rwrow ${ok ? "ok" : ""}">
          <ha-icon icon="${esc(rw.icon || "mdi:gift-outline")}"></ha-icon>
          <div class="rwtxt"><b>${esc(rw.name)}</b><div class="rwbar"><i style="width:${pct}%"></i></div></div>
          ${ok ? `<button class="rwbtn" data-rw="${i}">Brug ${rw.points}</button>` : `<span class="rwpts">${bal}/${rw.points}</span>`}
        </div>`;
      })
      .join("");
    let shared = "";
    if (c.shared_reward && c.week_goal) {
      const kids = Object.keys(c.people || {}).filter((k) => this._ciP(k));
      const reached = kids.filter((k) => (this._ciWeek(k) || 0) >= Number(c.week_goal));
      shared = `<div class="rwshared ${reached.length === kids.length ? "ok" : ""}"><ha-icon icon="${esc(c.shared_reward.icon || "mdi:account-group")}"></ha-icon>
        <div><b>${esc(c.shared_reward.name)}</b><small>${reached.length} af ${kids.length} har nået ugemålet${reached.length === kids.length ? " · I har fortjent den!" : ""}</small></div></div>`;
    }
    const week = this._ciWeek(key);
    const goal = Number(c.week_goal || 0);
    const wk = goal && week != null
      ? `<div class="rwweek"><span>Ugens point</span><b>${week} <small>/ ${goal}</small></b><div class="cibar"><i style="width:${Math.min(100, Math.round((week / goal) * 100))}%"></i></div></div>`
      : "";
    return `<div class="card rwcard"><div class="chead"><h2>Belønninger</h2><span class="sub"><ha-icon icon="mdi:piggy-bank-outline"></ha-icon> ${bal} point</span></div>${wk}${shared}${rows}</div>`;
  }

  /* Tjek ind i 6 trin */
  _ciHash(t) {
    let h = 0;
    for (const ch of String(t)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return h.toString(36).slice(0, 5);
  }

  _ciTodayItems(key) {
    const today = startOfDay(new Date());
    const evs = this._onDay(today)
      .filter((e) => (e.kind === "event" || e.kind === "work") && e.people.includes(key))
      .map((e) => ({ h: this._ciHash("e" + e.title + e.start.getHours()), name: e.title, sub: this._timeLabel(e, today), icon: "mdi:calendar-outline" }));
    const eod = addDays(today, 1);
    const ch = this._chCfg()
      ? this._chTasks()
          .filter((t) => t.who.includes(key) && t.due && t.due < eod)
          .map((t) => ({ h: this._ciHash("c" + t.id), name: t.name, sub: t.due < today ? "Skulle have været lavet" : "Opgave i dag", icon: this._chIcon(t.name) }))
      : [];
    return [...evs, ...ch];
  }

  _ciQuiz() {
    if (!this._quoteCfg()) return null;
    const now = new Date();
    const y = this._quoteOf(addDays(now, -1));
    const others = [3, 11].map((k) => this._quoteOf(addDays(now, -1 - k))).filter((q) => q && q !== y);
    if (!y || others.length < 2) return null;
    const opts = [y, ...others.slice(0, 2)];
    const r = now.getDate() % 3; // fast rækkefølge i løbet af dagen
    const order = [opts[(0 + r) % 3], opts[(1 + r) % 3], opts[(2 + r) % 3]];
    return { right: y, opts: order };
  }

  _ciPic(key) {
    return !!(this._ciP(key) || {}).pictures;
  }

  // Billede til aftaler i billed-tjek ind.
  _ciPicIcon(name) {
    const n = String(name).toLowerCase();
    const map = [[/gymnastik|idræt|turn/, "mdi:gymnastics"], [/fodbold/, "mdi:soccer"], [/svøm/, "mdi:swim"], [/klaver|musik|sang/, "mdi:piano"], [/fødselsdag|fest/, "mdi:cake-variant"], [/jul|nisse/, "mdi:pine-tree"], [/læge|tandlæge/, "mdi:tooth-outline"], [/spis|mad|middag/, "mdi:silverware-fork-knife"], [/tur|skov/, "mdi:pine-tree-variant-outline"], [/farmor|mormor|farfar|morfar|bedste/, "mdi:human-cane"], [/legeaftale|leg/, "mdi:human-child"], [/frisør/, "mdi:content-cut"], [/bad/, "mdi:bathtub-outline"]];
    const f = map.find(([r]) => r.test(n));
    return f ? f[1] : "mdi:calendar-star";
  }

  _ciSteps(key) {
    if (this._ciPic(key)) {
      const st = ["mood"];
      if (this._ciTodayItems(key).length) st.push("tasks");
      if (this._ciTasks(key).length) st.push("chores");
      st.push("done");
      return st;
    }
    const msg = this._st(this._config.message)?.state;
    const hasMsg = msg && !["", "unknown", "unavailable"].includes(msg);
    const steps = ["mood"];
    if (hasMsg) steps.push("msg");
    steps.push("tasks");
    if (this._quoteCfg()) steps.push("quote");
    if (this._ciTasks(key).length) steps.push("chores");
    steps.push("done");
    return steps;
  }

  _ciMoodQs() {
    return [
      { id: 0, q: "Hvordan har du det i dag?", opts: [["mdi:emoticon-cry-outline", "Skidt"], ["mdi:emoticon-sad-outline", "Ikke så godt"], ["mdi:emoticon-neutral-outline", "Okay"], ["mdi:emoticon-happy-outline", "Godt"], ["mdi:emoticon-excited-outline", "Super"]] },
      { id: 1, q: "Hvor travlt har du det?", opts: [["mdi:sofa-outline", "Roligt"], ["mdi:walk", "Lidt travlt"], ["mdi:run-fast", "Meget travlt"]] },
      { id: 2, q: "Hvor meget overskud har du?", opts: [["mdi:battery-low", "Lidt"], ["mdi:battery-medium", "Noget"], ["mdi:battery-high", "Masser"]] },
    ];
  }

  _ciMoodParse(m) {
    const hide = /x$/.test(m || "");
    const v = (m || "").replace(/x$/, "").split(",").map((x) => (x === "-" || x === "" ? null : Number(x)));
    return { v: [v[0] ?? null, v[1] ?? null, v[2] ?? null], hide, set: !!m };
  }

  _ciOpen(key) {
    const r = this._ciRaw(key);
    const steps = this._ciSteps(key);
    this._ciw = { key, i: 0, mood: this._ciMoodParse(r.mood) };
    if (r.last === ymd(new Date())) this._ciw.i = steps.length - 1;
    this._render();
  }

  _ciGo(delta) {
    const w = this._ciw;
    if (!w) return;
    const steps = this._ciSteps(w.key);
    w.i = Math.max(0, Math.min(steps.length - 1, w.i + delta));
    if (steps[w.i] === "done") this._ciCheckIn(w.key);
    this._render();
  }

  _renderCiWizard() {
    const w = this._ciw;
    const key = w.key;
    const pp = this._person(key);
    const steps = this._ciSteps(key);
    const step = steps[w.i];
    const r = this._ciRaw(key);
    const dots = steps.map((s, i) => `<i class="${i < w.i ? "past" : i === w.i ? "cur" : ""}"></i>`).join("");
    let body = "";
    let next = `<button class="bdark big" data-ciwnext>Næste</button>`;
    const pic = this._ciPic(key);
    const arrow = `<button class="bdark big parrow" data-ciwnext aria-label="Næste"><ha-icon icon="mdi:arrow-right-bold"></ha-icon></button>`;
    if (pic && step === "mood") {
      const q0 = this._ciMoodQs()[0];
      body = `<h2 class="ph">Hvordan har du det, ${esc(pp ? pp.name : "")}?</h2><div class="pfaces">${q0.opts
        .map(([ic, t], i) => `<button class="pface ${w.mood.v[0] === i + 1 ? "on" : ""}" data-ciwmood="0:${i + 1}" aria-label="${t}" aria-pressed="${w.mood.v[0] === i + 1}"><ha-icon icon="${ic}"></ha-icon></button>`)
        .join("")}</div>`;
      next = `<button class="bdark big parrow" data-ciwmoodok aria-label="Næste"><ha-icon icon="mdi:arrow-right-bold"></ha-icon></button>`;
    } else if (pic && step === "tasks") {
      const items = this._ciTodayItems(key);
      body = `<h2 class="ph">I dag skal du</h2><div class="pgrid">${items
        .map((it) => {
          const a = r.ans[it.h];
          return `<button class="ptile ${a === "s" ? "on" : ""}" data-ciwans="${it.h}.s" aria-pressed="${a === "s"}"><ha-icon icon="${esc(it.icon === "mdi:calendar-outline" ? this._ciPicIcon(it.name) : it.icon)}"></ha-icon><span>${esc(it.name)}</span><small>${esc(it.sub || "")}</small>${a === "s" ? `<i class="pcheck"><ha-icon icon="mdi:eye-check"></ha-icon></i>` : ""}</button>`;
        })
        .join("")}</div><div class="phint"><ha-icon icon="mdi:gesture-tap"></ha-icon><ha-icon icon="mdi:eye-check"></ha-icon></div>`;
      next = arrow;
    } else if (pic && step === "chores") {
      const done = this._ciDone(key);
      body = `<h2 class="ph">Det har jeg gjort</h2><div class="pgrid">${this._ciTasks(key)
        .map((t) => {
          const on = done.has(t.id);
          const pts = Number(t.points ?? 1);
          return `<button class="ptile ${on ? "on" : ""}" data-ci="${esc(t.id)}" aria-pressed="${on}" aria-label="${esc(t.name)}"><ha-icon icon="${esc(t.icon || "mdi:star-outline")}"></ha-icon><span>${esc(t.name)}</span><b class="pstars">${'<ha-icon icon="mdi:star"></ha-icon>'.repeat(Math.min(pts, 5))}</b>${on ? `<i class="pcheck"><ha-icon icon="mdi:check-bold"></ha-icon></i>` : ""}</button>`;
        })
        .join("")}</div>`;
      next = arrow;
    } else if (pic && step === "done") {
      const bal = this._ciPoints(key) || 0;
      const sk = this._ciStreak(key);
      body = `<div class="cwdone pdone"><ha-icon icon="mdi:party-popper"></ha-icon><h2>Godt gået, ${esc(pp ? pp.name : "")}!</h2>
        <div class="pdnum"><span><ha-icon icon="mdi:piggy-bank"></ha-icon><b>${bal}</b></span><span><ha-icon icon="mdi:fire"></ha-icon><b>${sk}</b></span></div></div>`;
      next = `<button class="bdark big parrow" data-ciwclose aria-label="Færdig"><ha-icon icon="mdi:check-bold"></ha-icon></button>`;
    } else if (step === "mood") {
      body = `<h2>Hvordan har du det, ${esc(pp ? pp.name : "")}?</h2>${this._ciMoodQs()
        .map((q) => `<div class="cwq"><div class="cwql">${q.q}</div><div class="cwopts">${q.opts
          .map(([ic, t], i) => `<button class="cwopt ${w.mood.v[q.id] === i + 1 ? "on" : ""}" data-ciwmood="${q.id}:${i + 1}" aria-pressed="${w.mood.v[q.id] === i + 1}"><ha-icon icon="${ic}"></ha-icon><span>${t}</span></button>`)
          .join("")}</div></div>`)
        .join("")}
        <label class="cwhide"><input type="checkbox" data-ciwhide ${w.mood.hide ? "checked" : ""}> Vis ikke mine svar i dag</label>`;
      next = `<button class="soft big" data-ciwskip>Spring over</button><button class="bdark big" data-ciwmoodok>Næste</button>`;
    } else if (step === "msg") {
      const msg = this._st(this._config.message).state;
      body = `<h2>Dagens besked</h2><div class="cwmsg"><ha-icon icon="mdi:heart-outline"></ha-icon><div>${esc(msg)}</div></div>`;
      next = r.seen ? next : `<button class="bdark big" data-ciwseen><ha-icon icon="mdi:eye-check-outline"></ha-icon> Set</button>`;
    } else if (step === "tasks") {
      const items = this._ciTodayItems(key);
      body = `<h2>Dine opgaver i dag</h2>${
        items.length
          ? `<div class="cwtasks">${items
              .map((it) => {
                const a = r.ans[it.h];
                return `<div class="cwtask ${a === "s" ? "seen" : a === "n" ? "cant" : ""}"><ha-icon icon="${esc(it.icon)}"></ha-icon><div class="cwtn"><b>${esc(it.name)}</b><small>${esc(it.sub || "")}</small></div>
                  <button class="cwa ${a === "s" ? "on" : ""}" data-ciwans="${it.h}.s">Set</button><button class="cwa no ${a === "n" ? "on" : ""}" data-ciwans="${it.h}.n">Kan ikke i dag</button></div>`;
              })
              .join("")}</div>`
          : `<div class="empty">Du har ingen aftaler eller opgaver i dag.</div>`
      }`;
    } else if (step === "quote") {
      const qz = this._ciQuiz();
      const qp = Number((this._ciCfg() || {}).quiz_points ?? 1);
      body = `<h2>Dagens citat</h2><div class="cwquote"><ha-icon icon="mdi:format-quote-open"></ha-icon><div>${esc(this._quoteOf(new Date()))}</div></div>${
        qz
          ? `<div class="cwql">Kan du huske gårsdagens citat?${qp ? ` <small>(+${qp} point for rigtigt svar)</small>` : ""}</div><div class="cwquiz">${qz.opts
              .map((o, i) => {
                const st = r.quiz ? (o === qz.right ? "right" : r.quiz === `0.${i}` ? "wrong" : "") : "";
                return `<button class="cwqo ${st}" data-ciwquiz="${i}" ${r.quiz ? "disabled" : ""}>${esc(o)}</button>`;
              })
              .join("")}</div>${r.quiz ? `<div class="cwres">${r.quiz === "1" ? "Rigtigt! Godt husket." : "Ikke helt. Det rigtige svar er markeret med grønt."}</div>` : ""}`
          : ""
      }`;
    } else if (step === "chores") {
      const done = this._ciDone(key);
      body = `<h2>Dine pligter</h2><div class="small">Kryds af, når du har gjort det. Du kan også gøre det senere.</div><div class="cilist">${this._ciTasks(key)
        .map((t) => {
          const on = done.has(t.id);
          return `<button class="citask ${on ? "on" : ""}" data-ci="${esc(t.id)}" aria-pressed="${on}"><span class="cibox"><ha-icon icon="${on ? "mdi:check-bold" : esc(t.icon || "mdi:checkbox-blank-outline")}"></ha-icon></span><span class="ciname">${esc(t.name)}</span><span class="cipts">+${Number(t.points ?? 1)}</span></button>`;
        })
        .join("")}</div>`;
    } else {
      const c = this._ciCfg() || {};
      const week = this._ciWeek(key);
      const goal = Number(c.week_goal || 0);
      const sk = this._ciStreak(key);
      const bal = this._ciPoints(key) || 0;
      const nextRw = this._ciRewards().find((x) => x.points > bal);
      body = `<div class="cwdone"><ha-icon icon="mdi:party-popper"></ha-icon><h2>Godt gået, ${esc(pp ? pp.name : "")}!</h2>
        <div class="cwstats"><div><b>${sk}</b><span>${sk === 1 ? "dag" : "dage"} i træk</span></div><div><b>${week == null ? "–" : week}${goal ? `<small>/${goal}</small>` : ""}</b><span>point i ugen</span></div><div><b>${bal}</b><span>i sparegrisen</span></div></div>
        ${nextRw ? `<div class="cwnext">${nextRw.points - bal} point til «${esc(nextRw.name)}»</div>` : this._ciRewards().length ? `<div class="cwnext">Du kan bruge dine point på en belønning!</div>` : ""}</div>`;
      next = `<button class="bdark big" data-ciwclose>Færdig</button>`;
    }
    const back = w.i > 0 && step !== "done" ? (pic ? `<button class="soft big parrow" data-ciwback aria-label="Tilbage"><ha-icon icon="mdi:arrow-left-bold"></ha-icon></button>` : `<button class="soft big" data-ciwback>Tilbage</button>`) : "";
    return `<div class="overlay" data-ciwov><div class="modal ciwiz" role="dialog" aria-modal="true" aria-label="Tjek ind" style="--pc:${pp ? pp.color : "var(--accent)"}">
      <div class="cwtop"><div class="cwdots">${dots}</div><span>Trin ${w.i + 1} af ${steps.length}</span><button class="cwx" data-ciwclose aria-label="Luk"><ha-icon icon="mdi:close"></ha-icon></button></div>
      <div class="cwbody">${body}</div>
      <div class="cwnav">${back}<span></span>${next}</div>
    </div></div>`;
  }

  _bindCiWizard() {
    const root = this.shadowRoot;
    const w = this._ciw;
    if (!w) return;
    const key = w.key;
    const q = (sel) => root.querySelectorAll(sel);
    const close = () => {
      this._ciw = null;
      this._render();
    };
    q("[data-ciwclose]").forEach((b) => b.addEventListener("click", close));
    q("[data-ciwnext]").forEach((b) => b.addEventListener("click", () => this._ciGo(1)));
    q("[data-ciwback]").forEach((b) => b.addEventListener("click", () => this._ciGo(-1)));
    q("[data-ciwmood]").forEach((b) =>
      b.addEventListener("click", () => {
        const [qi, v] = b.getAttribute("data-ciwmood").split(":").map(Number);
        w.mood.v[qi] = w.mood.v[qi] === v ? null : v;
        this._render();
      })
    );
    q("[data-ciwhide]").forEach((b) => b.addEventListener("change", () => (w.mood.hide = b.checked)));
    const saveMood = (skip) => {
      const r = this._ciRaw(key);
      r.mood = skip ? "-,-,-" : w.mood.v.map((x) => (x == null ? "-" : x)).join(",") + (w.mood.hide ? "x" : "");
      if (skip && w.mood.hide) r.mood += "x";
      this._ciWrite(key, r);
      this._ciGo(1);
    };
    q("[data-ciwmoodok]").forEach((b) => b.addEventListener("click", () => saveMood(false)));
    q("[data-ciwskip]").forEach((b) => b.addEventListener("click", () => saveMood(true)));
    q("[data-ciwseen]").forEach((b) =>
      b.addEventListener("click", () => {
        const r = this._ciRaw(key);
        r.seen = "1";
        this._ciWrite(key, r);
        this._ciGo(1);
      })
    );
    q("[data-ciwans]").forEach((b) =>
      b.addEventListener("click", () => {
        const [h, v] = b.getAttribute("data-ciwans").split(".");
        const r = this._ciRaw(key);
        if (r.ans[h] === v) delete r.ans[h];
        else r.ans[h] = v;
        this._ciWrite(key, r);
        this._render();
      })
    );
    q("[data-ciwquiz]").forEach((b) =>
      b.addEventListener("click", () => {
        const qz = this._ciQuiz();
        const r = this._ciRaw(key);
        if (!qz || r.quiz) return;
        const ok = qz.opts[Number(b.getAttribute("data-ciwquiz"))] === qz.right;
        r.quiz = ok ? "1" : `0.${b.getAttribute("data-ciwquiz")}`;
        this._ciWrite(key, r);
        if (ok) this._ciAdd(key, Number((this._ciCfg() || {}).quiz_points ?? 1));
        this._render();
      })
    );
    q(".ciwiz [data-ci]").forEach((b) => b.addEventListener("click", () => this._ciToggle(key, b.getAttribute("data-ci"))));
  }

  // Til forsiden: hvem har tjekket ind, humør og "kan ikke i dag".
  _ciStatus(key) {
    if (!this._ciP(key)) return "";
    const r = this._ciRaw(key);
    if (r.last !== ymd(new Date())) return `<span class="cist no" title="Ikke tjekket ind i dag"><ha-icon icon="mdi:clock-outline"></ha-icon></span>`;
    const m = this._ciMoodParse(r.mood);
    const face = !m.hide && m.v[0] ? this._ciMoodQs()[0].opts[m.v[0] - 1] : null;
    const cant = Object.values(r.ans).filter((v) => v === "n").length;
    return `<span class="cist" title="Tjekket ind kl. ${esc(r.at)}"><ha-icon icon="mdi:check-circle"></ha-icon>${esc(r.at)}</span>${face ? `<span class="cist mood" title="${esc(face[1])}"><ha-icon icon="${face[0]}"></ha-icon></span>` : ""}${cant ? `<span class="cist cant" title="${cant} ${cant === 1 ? "ting" : "ting"} kan ikke i dag"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${cant}</span>` : ""}`;
  }

  _renderCheckin(key) {
    const c = this._ciCfg();
    const p = this._ciP(key);
    const tasks = this._ciTasks(key);
    const useIn = c && c.daily_checkin !== false;
    if (!c || !p || (!tasks.length && !useIn))
      return `<div class="card placeholder"><div class="chead"><h2>Tjek ind</h2></div><div class="empty">Ikke sat op for dig endnu.</div></div>`;
    const done = this._ciDone(key);
    const raw = this._ciRaw(key);
    const inToday = raw.last === ymd(new Date());
    const streak = this._ciStreak(key);
    const inPts = Number(c.checkin_points ?? 1);
    const today = tasks.filter((t) => done.has(t.id)).reduce((s, t) => s + Number(t.points ?? 1), 0) + (inToday ? inPts : 0);
    const streakTxt = streak ? `${streak} ${streak === 1 ? "dag" : "dage"} i træk` : "";
    const inBtn = !useIn ? "" : inToday
      ? `<div class="cin done ${this._ciCheer === "_in" ? "cheer" : ""}"><span class="cibox"><ha-icon icon="mdi:check-bold"></ha-icon></span><span class="ciname">Tjekket ind kl. ${esc(raw.at || "")}<small>${esc(streakTxt)}</small></span><span class="cipts">+${inPts}</span></div>`
      : `<button class="cin" data-cin><span class="cibox"><ha-icon icon="mdi:map-marker-check-outline"></ha-icon></span><span class="ciname">Tjek ind<small>${streak ? `${esc(streakTxt)} indtil nu, hold striben!` : "Tryk, når du er kommet hjem"}</small></span><span class="cipts">+${inPts}</span></button>`;
    const reopen = useIn && inToday && c.wizard !== false ? `<button class="mini cwre" data-cin>Se dit tjek ind</button>` : "";
    const week = this._ciWeek(key);
    const goal = Number(c.week_goal || 0);
    const pct = goal && week != null ? Math.min(100, Math.round((week / goal) * 100)) : 0;
    const items = tasks
      .map((t) => {
        const on = done.has(t.id);
        return `<button class="citask ${on ? "on" : ""} ${this._ciCheer === t.id ? "cheer" : ""}" data-ci="${esc(t.id)}" aria-pressed="${on}">
          <span class="cibox"><ha-icon icon="${on ? "mdi:check-bold" : esc(t.icon || "mdi:checkbox-blank-outline")}"></ha-icon></span>
          <span class="ciname">${esc(t.name)}</span>
          <span class="cipts">+${Number(t.points ?? 1)}</span>
        </button>`;
      })
      .join("");
    const compact = c.wizard !== false;
    const choresBtn = compact && tasks.length ? `<button class="cichores" data-cichores><ha-icon icon="mdi:format-list-checks"></ha-icon><span>Mine pligter</span><b>${done.size} af ${tasks.length}</b><ha-icon icon="mdi:chevron-right"></ha-icon></button>` : "";
    return `<div class="card ${compact ? "" : "grow"} cicard">
      <div class="chead"><h2>Tjek ind</h2><span class="sub">${today} point i dag</span></div>
      ${inBtn}${reopen}${choresBtn}
      ${tasks.length && !compact ? `<div class="cilist">${items}</div>` : ""}
      <div class="ciweek">
        <div class="ciwrow"><span>Ugens point</span><b>${week == null ? "–" : week}${goal ? ` <small>/ ${goal}</small>` : ""}</b></div>
        ${goal ? `<div class="cibar"><i style="width:${pct}%"></i></div>${week != null && week >= goal ? `<div class="cigoal">${esc(c.goal_text || "Ugens mål er nået!")}</div>` : ""}` : ""}
      </div>
    </div>`;
  }

  /* ---------- Musik ---------- */

  _musicPlayers() {
    const m = this._config.music || {};
    return (m.players || []).map((p) => (typeof p === "string" ? { entity: p } : p)).filter((p) => p.entity);
  }

  _musicEntities() {
    if (this._page !== "music") return [];
    return this._musicPlayers().flatMap((p) => [p.entity, p.radio_entity]).filter(Boolean);
  }

  _musicTarget() {
    const ps = this._musicPlayers();
    if (!ps.length) return null;
    let t = ps.find((p) => p.entity === this._mTarget);
    if (!t) {
      t = ps.find((p) => this._st(p.entity)?.state === "playing" && !this._isInput(this._st(p.entity))) || ps.find((p) => this._mGroup(p).length > 1) || ps[0];
      this._mTarget = t.entity;
    }
    return t;
  }

  _isInput(st) {
    const id = String(st?.attributes?.media_content_id || st?.attributes?.app_id || "");
    return id.startsWith("inputs/") || /\b(HDMI|Optical|AUX|Coaxial)\b/.test(st?.attributes?.source || "");
  }

  _mName(p) {
    return p.name || this._st(p.entity)?.attributes.friendly_name || p.entity;
  }

  // v1.54: MA's "Universal Player" kan ikke gruppere -> brug HEOS-entiteten (radio_entity), hvis den kan.
  // v1.66.3: altid HEOS-entiteten, når den kan. Nogle MA-spillere kan selv gruppere og andre ikke,
  // og HEOS afviser en gruppe, der blander MA- og HEOS-entiteter.
  _mCanGroup(id) {
    return !!((this._st(id)?.attributes.supported_features || 0) & 524288);
  }

  _mGrpEnt(p) {
    if (!p) return null;
    return p.radio_entity && this._mCanGroup(p.radio_entity) ? p.radio_entity : p.entity;
  }

  _mGroup(p) {
    const ge = this._mGrpEnt(p);
    const gm = this._st(ge)?.attributes.group_members || [];
    if (gm.length < 2) return [p.entity];
    if (ge === p.entity) return gm;
    const ps = this._musicPlayers();
    const out = gm.map((id) => (ps.find((x) => x.radio_entity === id) || {}).entity).filter(Boolean);
    return out.length > 1 ? out : [p.entity];
  }

  // v1.66.4: lydstyrken kan gå i stå på enten MA- eller HEOS-entiteten (forskelligt fra højttaler til højttaler),
  // når der spilles i gruppe. Vis derfor den af de to, hvis lydstyrke sidst har ændret sig.
  _mVolTrack() {
    const seen = (this._mVolSeen = this._mVolSeen || {});
    const src = (this._mVolSrc = this._mVolSrc || {});
    for (const p of this._musicPlayers()) {
      if (!p.radio_entity) continue;
      const moved = [];
      for (const id of [p.radio_entity, p.entity]) {
        const v = this._st(id)?.attributes.volume_level;
        if (v == null) continue;
        if (seen[id] != null && seen[id] !== v) moved.push(id);
        seen[id] = v;
      }
      if (moved.length) src[p.entity] = moved.length === 1 ? moved[0] : null;
    }
  }

  // Tilstanden, lydstyrken læses fra. Er intet ændret endnu, bruges den senest opdaterede af de to.
  _mVolSt(p) {
    const has = (st) => st && st.attributes.volume_level != null;
    const src = this._st((this._mVolSrc || {})[p.entity]);
    if (has(src)) return src;
    const ma = this._st(p.entity), heos = this._st(p.radio_entity);
    if (!has(heos)) return ma;
    if (!has(ma)) return heos;
    return String(heos.last_updated || "") > String(ma.last_updated || "") ? heos : ma;
  }

  _mVol(p) {
    return (p && this._mVolSt(p)?.attributes.volume_level) || 0;
  }

  _mStatus(st) {
    if (!st || st.state === "unavailable") return "Ikke tilgængelig";
    const a = st.attributes;
    if (this._isInput(st)) return st.state === "playing" ? (/HDMI/.test(a.source || a.media_title || "") ? "TV-lyd" : a.media_title || "Indgang") : "Klar";
    if (st.state === "playing" || st.state === "paused") {
      const t = [a.media_title, a.media_artist].filter(Boolean).join(" – ");
      return (st.state === "paused" ? "Pause · " : "") + (t || "Spiller");
    }
    return st.state === "off" ? "Slukket" : "Klar";
  }

  async _mFetchPlaylists() {
    const m = this._config.music || {};
    if (!m.config_entry_id || this._mLoading) return;
    if (this._mLists && Date.now() - this._mListsAt < 10 * 60000) return;
    this._mLoading = true;
    const call = (data) =>
      this._hass.connection
        .sendMessagePromise({ type: "call_service", domain: "music_assistant", service: "get_library", service_data: { config_entry_id: m.config_entry_id, media_type: "playlist", ...data }, return_response: true })
        .then((r) => (r && r.response && r.response.items) || [])
        .catch((e) => {
          console.warn("Familietavle: music_assistant.get_library", e);
          return [];
        });
    try {
      // v1.49: hele biblioteket hentes (til favorit-hjerter og "Alle mine playlister").
      // Senest spillet: op til 4 fra Spotify og 4 fra SoundCloud. Favoritter: kun playlister med hjerte i Music Assistant.
      const limit = m.playlist_limit || 12;
      const per = m.recent_per_source ?? 4;
      const [lib, maRecent, spRecent] = await Promise.all([call({ limit: 500 }), per ? call({ order_by: "last_played_desc", limit: 60 }) : [], per ? this._mSpotifyRecent(m, per + 2) : []]);
      // v1.63: siden MA 2.11 er favoritter personlige pr. MA-bruger. Hjertet gemmes med rest_command-tokenet,
      // så favoritterne læses også med det (music.favorites, standard ma_favoritter). Uden den bruges HA-integrationens svar.
      const fsvc = this._mQSvc("favorites", "ma_favoritter");
      if (fsvc) {
        try {
          const r = await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "rest_command", service: fsvc, service_data: {}, return_response: true });
          const c = r && r.response && r.response.status < 400 ? r.response.content : null;
          if (Array.isArray(c)) {
            const fav = new Set(c.filter((x) => x && x.favorite !== false).map((x) => x.uri));
            for (const i of lib) i.favorite = fav.has(i.uri);
          }
        } catch (e) {
          console.warn("Familietavle: favoritter", e);
        }
      }
      this._mLib = lib;
      const L = (i) => this._mLibOf(i) || i;
      const seen = new Set();
      const uniq = (i) => i && i.uri && !seen.has(i.uri) && !seen.has("n:" + this._mNorm(i.name)) && seen.add(i.uri) && seen.add("n:" + this._mNorm(i.name));
      const recSp = [...spRecent, ...maRecent].map(L).filter((i) => this._mSource(i) === "spotify").filter(uniq).slice(0, per);
      const recSc = maRecent.map(L).filter((i) => this._mSource(i) === "soundcloud").filter(uniq).slice(0, per);
      const pinned = (m.playlists || []).map((x) => (typeof x === "string" ? { uri: x } : x));
      const favs = pinned.map((p) => ({ ...(lib.find((i) => i.uri === p.uri) || { uri: p.uri, name: p.name || p.uri }), ...(p.name ? { name: p.name } : {}) }));
      for (const i of lib) if (i.favorite && favs.length < limit && !favs.some((x) => x.uri === i.uri)) favs.push(i);
      this._mSecs = [
        ["Senest spillet · Spotify", recSp],
        ["Senest spillet · SoundCloud", recSc],
        ["Favoritter", favs],
      ];
      this._mLists = [...recSp, ...recSc, ...favs];
      this._mListsAt = Date.now();
    } finally {
      this._mLoading = false;
    }
    if (this._page === "music") this._render();
  }

  async _mDoSearch(q) {
    const m = this._config.music || {};
    q = q.trim();
    if (q.length < 2) return;
    const kind = this._mKind === "track" ? "track" : "playlist";
    const n = (this._mSeq = (this._mSeq || 0) + 1);
    const stale = () => n !== this._mSeq || (this._mQ || "").trim() !== q || (this._mKind === "track" ? "track" : "playlist") !== kind;
    const old = this._mRes && this._mRes.kind === kind ? this._mRes.items : [];
    this._mRes = { q, kind, loading: true, items: old };
    this._render();
    const get = async (limit) => {
      const x = await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "music_assistant", service: "search", service_data: { config_entry_id: m.config_entry_id, name: q, media_type: [kind], limit }, return_response: true });
      // v1.64: sange med available === false (fx kun-Go+) vises ikke. MA sorterer selv forsmag og DRM fra.
      return ((x && x.response && x.response[kind + "s"]) || []).filter((i) => i && i.uri && i.available !== false);
    };
    const show = (items, more) => {
      const seen = new Set();
      this._mRes = { q, kind, loading: false, more, items: items.filter((i) => !seen.has(i.uri) && seen.add(i.uri)) };
      if (this._page === "music" && !this._mDrag) this._render();
    };
    // v1.68: Music Assistant henter Spotify 10 ad gangen med pause imellem og svarer først, når alt er hentet.
    // Vis derfor de første 10 med det samme, og hent resten bagefter, hvis der ikke er skrevet videre.
    let first = [];
    try {
      first = await get(10);
    } catch (e) {
      console.warn("Familietavle: music_assistant.search", e);
    }
    if (stale()) return;
    show(first, true);
    await new Promise((r) => setTimeout(r, 600));
    if (stale()) return;
    let rest = [];
    try {
      rest = await get(m.search_limit || 20); // 20 i alt rækker til 8 pr. kilde
    } catch (e) {
      console.warn("Familietavle: music_assistant.search", e);
    }
    if (!stale()) show([...first, ...rest], false);
  }

  // v1.41: playlister spillet i Spotify-appen (telefon, pc) læses fra Spotify-integrationens historik (attribut media_playlist)
  // og slås op i Music Assistant ved navn, så de kan startes på højttalerne.
  async _mSpotifyRecent(m, max) {
    const ent = m.spotify;
    if (!ent) return [];
    try {
      const days = m.spotify_days || 30;
      const r = await this._hass.connection.sendMessagePromise({ type: "history/history_during_period", start_time: new Date(Date.now() - days * 86400000).toISOString(), entity_ids: [ent], minimal_response: false, no_attributes: false, significant_changes_only: false });
      const rows = (r && r[ent]) || [];
      const last = new Map();
      for (const x of rows) {
        const a = x.a || x.attributes || {};
        const name = a.media_playlist;
        const t = Number(x.lu || x.lc || 0) || Date.parse(x.last_updated || x.last_changed || 0) / 1000;
        if (name && (!last.has(name) || last.get(name) < t)) last.set(name, t);
      }
      const names = [...last.entries()].sort((a, b) => b[1] - a[1]).slice(0, max).map((e) => e[0]);
      const found = await Promise.all(
        names.map((name) =>
          this._hass.connection
            .sendMessagePromise({ type: "call_service", domain: "music_assistant", service: "search", service_data: { config_entry_id: m.config_entry_id, name, media_type: ["playlist"], limit: 5 }, return_response: true })
            .then((x) => {
              // v1.45.1: SoundCloud kan have kopier med samme navn. Kun Spotify-hits (spotify-uri eller Spotify-billede) tæller.
              const norm = (t) => String(t || "").toLowerCase().replace(/\s+/g, " ").trim();
              const pl = ((x && x.response && x.response.playlists) || []).filter((i) => this._mSource(i) === "spotify");
              const hit = pl.find((i) => i.name === name) || pl.find((i) => norm(i.name) === norm(name)) || null;
              return hit ? { ...hit, _src: "spotify" } : null;
            })
            .catch(() => null)
        )
      );
      return found.filter(Boolean);
    } catch (e) {
      console.warn("Familietavle: Spotify-historik", e);
      return [];
    }
  }

  // v1.45: kilde ud fra billedadressen (MA's bibliotek oplyser ikke udbyderen til HA).
  // Spotify-playlister har altid et Spotify-billede; SoundCloud har sndcdn.com eller intet billede.
  _mSource(i) {
    if (i._src) return i._src;
    const uri = String(i.uri || "");
    if (/^spotify/.test(uri)) return "spotify";
    if (/^soundcloud/.test(uri)) return "soundcloud";
    const img = String(i.image || "");
    if (/scdn\.co|spotifycdn\.com/.test(img)) return "spotify";
    // v1.49: Music Assistants egne lister (Infinite Mix, Random …) deler ét billede fra MA's imageproxy.
    if (/imageproxy\/55fac4899e170b4c/.test(img) || /^(All favorited tracks|Recently (added|played) tracks|Random (Album|Artist) \(from library\)|Infinite Mix \(.*\)|\d+ Random tracks \(from library\))$/.test(String(i.name || ""))) return "builtin";
    if (/\/imageproxy\//.test(img)) return "soundcloud";
    if (/sndcdn\.com/.test(img) || !img) return "soundcloud";
    return "";
  }

  _mNorm(t) {
    return String(t || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  // v1.49: samme playliste i biblioteket (library://playlist/N), fundet ud fra uri eller navn.
  _mLibOf(i) {
    const lib = this._mLib || [];
    if (!i) return null;
    return lib.find((x) => x.uri === i.uri) || lib.find((x) => this._mNorm(x.name) === this._mNorm(i.name)) || null;
  }

  _mFavOn() {
    const rc = (this._hass && this._hass.services && this._hass.services.rest_command) || {};
    const m = this._config.music || {};
    return !!(rc[m.favorite_add || "ma_favorit_til"] && rc[m.favorite_remove || "ma_favorit_fra"]);
  }

  _mHeart(i, ref) {
    if (!this._mFavOn()) return "";
    const li = this._mLibOf(i);
    const on = !!(li ? li.favorite : i.favorite);
    return `<button class="plfav ${on ? "on" : ""}" data-mfav="${ref}" aria-label="${on ? "Fjern fra favoritter" : "Gør til favorit"}" aria-pressed="${on}"><ha-icon icon="mdi:${on ? "heart" : "heart-outline"}"></ha-icon></button>`;
  }

  // Tryk på hjertet: rest_command → Music Assistants API (music/favorites/add_item / remove_item).
  async _mToggleFav(i) {
    const m = this._config.music || {};
    const li = this._mLibOf(i);
    const on = !!(li ? li.favorite : i.favorite);
    const id = li && (/^library:\/\/playlist\/(\d+)$/.exec(li.uri) || [])[1];
    if (on && !id) return this._toast("Playlisten kunne ikke findes i Music Assistants bibliotek.");
    if (li) li.favorite = !on;
    i.favorite = !on;
    this._render();
    try {
      await this._hass.callService("rest_command", on ? m.favorite_remove || "ma_favorit_fra" : m.favorite_add || "ma_favorit_til", on ? { item_id: id } : { uri: (li && li.uri) || i.uri });
    } catch (e) {
      console.warn("Familietavle: favorit", e);
      if (li) li.favorite = on;
      i.favorite = on;
      this._toast("Favoritten kunne ikke gemmes i Music Assistant.");
    }
    setTimeout(() => { this._mListsAt = 0; this._mFetchPlaylists(); }, 1500);
  }

  _mRef(i) {
    this._mRefs = this._mRefs || [];
    return this._mRefs.push(i) - 1;
  }

  _mTile(i) {
    const k = this._mRef(i);
    return `<div class="plw"><button class="pl ${this._mSource(i)}" data-mref="${k}"><b class="plbox">${this._mImg(i.image, "plimg")}${this._mBadge(i)}</b><span>${esc(String(i.name || "").trim())}</span></button>${this._mHeart(i, k)}</div>`;
  }

  // v1.46.1: SoundCloud lægger hele beskrivelsen i albumfeltet. Vis kun første linje, højst 60 tegn.
  _mShort(t) {
    const x = String(t || "").split("\n")[0].trim();
    return x.length > 60 ? x.slice(0, 57).trimEnd() + "…" : x;
  }

  _mBadge(i) {
    const src = this._mSource(i);
    if (!src || src === "builtin") return "";
    return `<i class="plsrc ${src}" title="${src === "spotify" ? "Spotify" : "SoundCloud"}"><ha-icon icon="mdi:${src}"></ha-icon></i>`;
  }

  _mImg(src, cls) {
    // v1.45.1: billeder fra en lokal adresse (fx Music Assistant på http://192.168.x.x) udløser Chromes
    // "Tilgå enheder på dit lokale netværk" og kan ikke hentes via Nabu Casa. Vis musiknoden i stedet.
    try {
      if (src && /^https?:/i.test(src)) {
        const u = new URL(src);
        if (u.host !== location.host && /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|localhost$|.*\.local$)/.test(u.hostname)) src = "";
      }
    } catch (e) {}
    return src ? `<img class="${cls}" src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:this.className+' noimg'}))">` : `<span class="${cls} noimg"><ha-icon icon="mdi:music"></ha-icon></span>`;
  }

  // v1.68: spiller gruppen radio? Radioen kører på HEOS-entiteten, så Music Assistant siger "ingen musik".
  // Efter pause på tavlen huskes stationen, så den kan startes igen.
  _mRadio(t) {
    const lead = this._musicPlayers().find((p) => p.entity === this._mGroup(t)[0]) || t;
    const on = this._saverStation(lead);
    if (on) { this._mRadOff = null; return { lead, source: on, on: true, seen: this._mHeos(lead).seen }; }
    const o = this._mRadOff;
    if (!o || o.ent !== lead.radio_entity) return null;
    if (["playing", "paused"].includes(this._st(lead.entity)?.state) || this._st(o.ent)?.state === "playing") return (this._mRadOff = null);
    return { lead, source: o.source, on: false };
  }

  _mRadioTxt(r) {
    const d = this._drLookup(r.source);
    const name = r.source.replace(/\s*\([^)]*\)\s*$/, "");
    return [d.title, [d.title !== name ? name : "", d.song || ""].filter(Boolean).join(" · ") || "Radio"];
  }

  // Program og sang skifter uden besked fra HA. Teksten rettes derfor direkte hvert 15. sekund, så længe Musik er fremme.
  _mRadioDraw() {
    const el = this.shadowRoot && this.shadowRoot.querySelector("[data-mradnow]");
    clearTimeout(this._mRadT);
    if (!el || !this.isConnected) return;
    this._mRadT = setTimeout(() => this._mRadioDraw(), 15000);
    const t = this._musicTarget();
    const r = t && this._mRadio(t);
    if (!r) return;
    const [a, b] = this._mRadioTxt(r);
    const set = (q, v) => { const x = el.querySelector(q); if (x.textContent !== v) x.textContent = v; };
    set(".ntitle", a);
    set(".nartist", b);
  }

  _mRadioToggle(r) {
    const ent = r.lead.radio_entity;
    if (!r.on) return this._mPlayRadio(r.lead, r.source);
    const f = this._mHeos(r.lead)?.attributes.supported_features || 0;
    this._mRadOff = { ent, source: r.source };
    for (const p of this._musicPlayers()) if (p.radio_entity && this._mGroup(r.lead).includes(p.entity)) this._mStopAt(p.radio_entity, true);
    return this._mSvc("media_player", f & 1 || !(f & 4096) ? "media_pause" : "media_stop", { entity_id: ent });
  }

  // v1.74.1: Music Assistant opfatter radioen som en afbrudt forbindelse og starter sin egen kø igen efter få sekunder.
  // Derfor stoppes den først, og radioen startes, når den er stille (eller senest efter 5 sekunder).
  async _mPlayRadio(lead, source) {
    const busy = () => this._mGroup(lead).filter((id) => {
      const s = this._st(id);
      return s && ["playing", "paused", "buffering"].includes(s.state) && s.attributes.app_id === "music_assistant";
    });
    const stop = busy();
    if (stop.length) {
      const calls = stop.map((id) => this._mSvc("media_player", "media_stop", { entity_id: id }));
      const seq = this._mSeq; // et nyere tryk på musik eller radio gælder i stedet
      await Promise.all(calls);
      for (const t0 = Date.now(); seq === this._mSeq && busy().length && Date.now() - t0 < 5000; ) await new Promise((r) => setTimeout(r, 100));
      if (seq !== this._mSeq) return;
    }
    return this._mSvc("media_player", "select_source", { entity_id: lead.radio_entity, source });
  }

  _renderNowPlaying(t) {
    const rad = this._mRadio(t);
    // v1.62: i en gruppe er det gruppelederen, der spiller – titel, cover og play/pause følger den, ikke den valgte højttaler.
    const st = this._st(this._mGroup(t)[0]) || this._st(t.entity);
    const a = st?.attributes || {};
    const playing = st?.state === "playing";
    const input = this._isInput(st);
    const hasMedia = !input && (st?.state === "playing" || st?.state === "paused") && (a.media_title || a.media_artist);
    const group = this._mGroup(t).map((id) => this._musicPlayers().find((p) => p.entity === id)).filter(Boolean);
    const where = group.length > 1 ? group.map((p) => this._mName(p)).join(", ") : this._mName(t);
    const ctl = (svc, icon, label, cls) => `<button class="mctl ${cls || ""}" data-mctl="${svc}" aria-label="${label}"><ha-icon icon="${icon}"></ha-icon></button>`;
    const lead = this._st(this._mGroup(t)[0]) || st;
    const shuf = !!(lead && lead.attributes.shuffle);
    const from = hasMedia && !rad ? this._mFromTxt(lead.entity_id, shuf) : "";
    const party = this._mPartyOn() ? `<button class="mini mparty" data-mparty><ha-icon icon="mdi:party-popper"></ha-icon>Party</button>` : "";
    const queue = `<button class="mini mqueue" data-mqopen><ha-icon icon="mdi:playlist-music-outline"></ha-icon>Kø</button>`;
    if (rad) {
      const h = this._mHeos(rad.lead)?.attributes || {};
      const [ti, su] = this._mRadioTxt(rad);
      return `<div class="card nowcard">
      <div class="chead"><h2>${rad.on ? "Spiller nu" : "Radio på pause"}</h2><span class="sub">${esc(where)}</span>${queue}${party}</div>
      <div class="now" data-mradnow>
        ${this._mImg(rad.on ? h.entity_picture_local || h.entity_picture : "", "cover")}
        <div class="nowtxt">
          <div class="ntitle">${esc(ti)}</div>
          <div class="nartist">${esc(su)}</div>
          <div class="mctls"><button class="mctl mplay" data-mradtoggle aria-label="${rad.on ? "Pause" : "Afspil"}"><ha-icon icon="${rad.on ? "mdi:pause" : "mdi:play"}"></ha-icon></button></div>
        </div>${this._renderPartyCorner()}
      </div>
    </div>`;
    }
    return `<div class="card nowcard">
      <div class="chead"><h2>Spiller nu</h2><span class="sub">${esc(where)}</span>${queue}${party}</div>
      <div class="now">
        ${this._mImg(hasMedia ? a.entity_picture_local || a.entity_picture : "", "cover")}
        <div class="nowtxt">
          <div class="ntitle">${esc(hasMedia ? a.media_title || "Ukendt nummer" : input && playing ? this._mStatus(st) : "Ingen musik")}</div>
          <div class="nartist">${esc(hasMedia ? [a.media_artist, this._mShort(a.media_album_name)].filter(Boolean).join(" · ") : input && playing ? "Højttaleren spiller fra en indgang" : "Vælg en playliste eller radio til højre")}</div>
          ${from ? `<div class="nartist nfrom"><ha-icon icon="mdi:${shuf ? "shuffle" : "playlist-play"}"></ha-icon>${esc(from)}</div>` : ""}
          <div class="mctls">
            ${ctl("media_previous_track", "mdi:skip-previous", "Forrige")}
            ${ctl("media_play_pause", playing ? "mdi:pause" : "mdi:play", playing ? "Pause" : "Afspil", "mplay")}
            ${ctl("media_next_track", "mdi:skip-next", "Næste")}
            <button class="mctl mshuf ${shuf ? "on" : ""}" data-mshuffle="${shuf ? 1 : 0}" aria-label="Bland" aria-pressed="${shuf}"><ha-icon icon="mdi:${shuf ? "shuffle" : "shuffle-disabled"}"></ha-icon><span>${shuf ? "Blander" : "Bland"}</span></button>
          </div>
        </div>${this._renderPartyCorner()}
      </div>
    </div>`;
  }

  _renderSpeakers(t) {
    const tg = this._mGroup(t);
    const tiles = this._musicPlayers()
      .map((p) => {
        const st = this._st(p.entity);
        const a = st?.attributes || {};
        const unav = this._mDown(p);
        const isT = p.entity === t.entity;
        const inG = tg.includes(p.entity);
        const vol = Math.round(this._mVol(p) * 100);
        // v1.64: i en gruppe viser alle medlemmer lederens sang (kun lederen har MA-køen).
        const sst = !unav && inG && tg.length > 1 ? this._st(tg[0]) || st : st;
        const radio = unav ? "" : this._saverStation((inG && tg.length > 1 && this._musicPlayers().find((x) => x.entity === tg[0])) || p).replace(/\s*\([^)]*\)\s*$/, "");
        const playing = !!radio || sst?.state === "playing";
        return `<div class="spk ${isT ? "sel" : ""} ${inG && !isT ? "ing" : ""} ${unav ? "off" : ""}">
          <button class="spkhead" data-mtarget="${esc(p.entity)}" ${unav ? "disabled" : ""}>
            <span class="hico ${playing ? "lit" : ""}"><ha-icon icon="${esc(p.icon || (playing ? "mdi:speaker-play" : "mdi:speaker"))}"></ha-icon></span>
            <span class="htxt"><span class="hname">${esc(this._mName(p))}</span><span class="hsub">${esc(radio || this._mStatus(!sst || sst.state === "unavailable" ? this._st(p.radio_entity) || sst : sst))}</span></span>
          </button>
          <div class="volrow">
            <ha-icon icon="${this._muted([p.entity]) || !vol ? "mdi:volume-off" : vol < 35 ? "mdi:volume-low" : vol < 70 ? "mdi:volume-medium" : "mdi:volume-high"}"></ha-icon>
            <input type="range" min="0" max="100" step="2" value="${vol}" data-mvol="${esc(p.entity)}" aria-label="Lydstyrke ${esc(this._mName(p))}" ${unav ? "disabled" : ""} style="--v:${vol}%">
            <span class="volnum">${vol}</span>
          </div>
          ${isT ? `<div class="spktag">${tg.length > 1 ? "Styrer gruppen" : "Valgt"}</div>` : `<button class="hbtn grp ${inG ? "on" : ""}" data-mgroup="${esc(p.entity)}" ${unav ? "disabled" : ""}>${inG ? "Fjern fra gruppen" : "Spil med her"}</button>`}
        </div>`;
      })
      .join("");
    // v1.55: master-lydstyrke for gruppen (relativ, så forskellen mellem højttalerne bevares).
    let master = "";
    if (tg.length > 1) {
      const mv = Math.round(Math.max(...tg.map((id) => this._mVol(this._musicPlayers().find((p) => p.entity === id)))) * 100);
      master = `<div class="spkmaster"><span class="mlabel"><ha-icon icon="mdi:speaker-multiple"></ha-icon>Hele gruppen</span>
        <div class="volrow"><ha-icon icon="${!mv ? "mdi:volume-off" : mv < 35 ? "mdi:volume-low" : mv < 70 ? "mdi:volume-medium" : "mdi:volume-high"}"></ha-icon>
        <input type="range" min="0" max="100" step="2" value="${mv}" data-mmaster="${mv}" aria-label="Lydstyrke for hele gruppen" style="--v:${mv}%"><span class="volnum">${mv}</span></div></div>`;
    }
    return `<div class="card">
      <div class="chead"><h2>Højttalere</h2><span class="sub">Tryk på en højttaler for at styre den</span></div>
      ${master}
      <div class="spkgrid">${tiles}</div>
    </div>`;
  }

  // v1.69: de to "Senest spillet"-lister står ved siden af hinanden på store liggende skærme.
  _mSecHtml(secs) {
    const one = ([label, its]) => `<section><div class="plsub">${esc(label)}</div><div class="plgrid">${its.map((i) => this._mTile(i)).join("")}</div></section>`;
    const last = secs.filter(([l]) => l.startsWith("Senest spillet"));
    if (last.length !== 2) return secs.map(one).join("");
    return `<div class="plpair">${last.map(one).join("")}</div>${secs.filter((x) => !last.includes(x)).map(one).join("")}`;
  }

  _renderPicks(t) {
    const m = this._config.music || {};
    this._mFetchPlaylists();
    const lists = this._mLists;
    const pl = lists == null
      ? `<div class="empty">Henter playlister …</div>`
      : lists.length
      ? this._mSecHtml((this._mSecs || []).filter(([, its]) => its.length))
      : `<div class="empty">Ingen playlister fundet i Music Assistant.</div>`;
    // v1.47: søg i Music Assistant (bibliotek + Spotify + SoundCloud).
    const q = this._mQ || "";
    const kind = this._mKind === "track" ? "track" : "playlist";
    const box = `<div class="msrow"><div class="msearch"><ha-icon icon="mdi:magnify"></ha-icon><input id="msearch" type="search" enterkeyhint="search" placeholder="${this._fon() ? (kind === "track" ? "Søg sange" : "Søg playlister") : kind === "track" ? "Søg sange på Spotify og SoundCloud" : "Søg playlister på Spotify og SoundCloud"}" value="${esc(q)}" autocomplete="off">${q ? '<button class="msclear" data-msclear aria-label="Ryd søgning"><ha-icon icon="mdi:close"></ha-icon></button>' : ""}</div>
      <div class="mkind" role="group" aria-label="Søg efter"><button class="${kind === "playlist" ? "on" : ""}" data-mkind="playlist">Playlister</button><button class="${kind === "track" ? "on" : ""}" data-mkind="track">Sange</button></div></div>`;
    let body = pl;
    if (q.trim().length >= 2) {
      const r = this._mRes;
      const wait = r && r.kind === kind && (r.loading || r.more);
      body = !r || r.kind !== kind
        ? q.trim().length < 3 ? pl : `<div class="empty">Søger …</div>`
        : !r.items.length && wait
        ? `<div class="empty">Søger …</div>`
        : kind === "track"
        ? this._renderTrackHits(r.items, q.trim())
        : r.items.length
        ? (() => {
            // v1.48: én række pr. kilde, Spotify først (MA blander udbyderne).
            const per = (this._config.music || {}).search_per_source || 8;
            const groups = [["spotify", "Spotify"], ["soundcloud", "SoundCloud"], ["", "Andre"]];
            return this._mCols(groups
              .map(([src, label]) => {
                const its = r.items.map((i, k) => [i, k]).filter(([i]) => (this._mSource(i) || "") === src).slice(0, per);
                return its.length ? `<div class="plsub">${label}</div><div class="plgrid">${its.map(([i]) => this._mTile(i)).join("")}</div>` : "";
              }));
          })()
        : `<div class="empty">Ingen playlister fundet for "${esc(q.trim())}".</div>`;
    }
    const busy = q.trim().length >= 2 && this._mRes && this._mRes.kind === kind && this._mRes.items.length && (this._mRes.loading || this._mRes.more);
    return `<div class="card grow">
      <div class="chead"><h2>${kind === "track" ? "Sange" : "Playlister"}</h2><span class="sub">${busy ? (this._mRes.loading ? "Søger …" : "Henter flere …") : ""}</span><span class="sub">Spiller i ${esc(this._mName(t))}${this._mGroup(t).length > 1 ? " + gruppe" : ""}</span><button class="mini mall" data-mallopen><ha-icon icon="mdi:playlist-music"></ha-icon>Alle mine playlister</button></div>
      ${box}
      ${body}
    </div>`;
  }

  // v1.64: sangresultater (én liste pr. kilde) med Spil som næste / Spil nu.
  _renderTrackHits(items, q) {
    this._mTracks = items;
    if (!items.length) return `<div class="empty">Ingen sange fundet for "${esc(q)}".</div>`;
    const per = (this._config.music || {}).search_per_source || 8;
    const groups = [["spotify", "Spotify"], ["soundcloud", "SoundCloud"], ["", "Andre"]];
    return this._mCols(groups
      .map(([src, label]) => {
        const its = items.map((i, k) => [i, k]).filter(([i]) => (this._mSource(i) || "") === src).slice(0, per);
        if (!its.length) return "";
        return `<div class="plsub">${label}</div><div class="mtlist">${its
          .map(([i, k]) => {
            const title = i.name + (i.version ? ` (${i.version})` : "");
            const artist = (i.artists || []).map((x) => x.name).filter(Boolean).join(", ");
            const img = i.image || (i.album && i.album.image) || "";
            return `<div class="mtrow">
              <span class="mtimg">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : '<ha-icon icon="mdi:music-note"></ha-icon>'}</span>
              <span class="mttxt"><span class="mtname">${esc(title)}</span><span class="mtart">${esc(artist)}</span></span>
              <button class="mtbtn mtnext ${(this._mNext || {})[i.uri] || ""}" data-mtrack="${k}" data-mten="next" data-mturi="${esc(i.uri)}" aria-label="Spil som næste"><span class="mtic"><ha-icon icon="mdi:playlist-play"></ha-icon><ha-icon icon="mdi:check-bold"></ha-icon></span>Spil som næste</button>
              <button class="mtbtn pri" data-mtrack="${k}" data-mten="play" aria-label="Spil nu"><ha-icon icon="mdi:play"></ha-icon></button>
            </div>`;
          })
          .join("")}</div>`;
      }));
  }

  // v1.67: kilderne står side om side, så SoundCloud ikke gemmer sig under Spotify (og bag skærmtastaturet).
  _mCols(parts) {
    const p = parts.filter(Boolean);
    return p.length > 1 ? `<div class="srccols">${p.map((h) => `<section>${h}</section>`).join("")}</div>` : p.join("");
  }

  // v1.67: "Spil som næste" kvitterer på selve knappen: farvet, mens Music Assistant svarer ("wait"), så et flueben i 1,5 s ("ok").
  // Ændres direkte i DOM'en, så ikonerne kan tone over; tilstanden huskes, hvis kortet tegnes om imens.
  _mNextSet(uri, state) {
    this._mNext = this._mNext || {};
    if (state) this._mNext[uri] = state;
    else delete this._mNext[uri];
    this.shadowRoot.querySelectorAll(".mtnext").forEach((b) => {
      if (b.getAttribute("data-mturi") !== uri) return;
      b.classList.toggle("wait", state === "wait");
      b.classList.toggle("ok", state === "ok");
    });
  }

  async _mPlayTrack(i, enqueue, lead) {
    const next = enqueue === "next";
    if (next && (this._mNext || {})[i.uri]) return; // allerede sendt: et dobbelttryk skal ikke give to i køen
    if (next) this._mNextSet(i.uri, "wait");
    // Sangen ligger allerede i køen, hvis højttaleren ikke svarer, så andet forsøg er "afspil" og ikke samme sang igen.
    else this._mWatch(lead, () => this._mSvc("media_player", "media_play", { entity_id: lead.entity }));
    try {
      await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "music_assistant", service: "play_media", service_data: { entity_id: lead.entity, media_id: i.uri, media_type: "track", enqueue } });
      if (next) {
        this._mNextSet(i.uri, "ok");
        setTimeout(() => this._mNextSet(i.uri, ""), 1500);
      }
      this._toast(next ? `"${i.name}" spiller som det næste.` : `Spiller "${i.name}".`);
      if (this._mKoe) this._mQLoad();
    } catch (e) {
      if (next) this._mNextSet(i.uri, "");
      console.warn("Familietavle: play_media track", e);
      this._toast("Sangen kunne ikke startes i Music Assistant.");
    }
  }

  // v1.44: radio som eget kort under højttalerne.
  _renderRadio(t) {
    const m = this._config.music || {};
    const lead = this._musicPlayers().find((p) => p.entity === this._mGroup(t)[0]) || t;
    const radioEnt = lead.radio_entity;
    const rsrc = radioEnt ? this._st(radioEnt)?.attributes.source_list || [] : [];
    const radio = (m.radio || rsrc.filter((s) => !/ - /.test(s))).map((r) => (typeof r === "string" ? { name: r, source: r } : { source: r.source || r.name, name: r.name || r.source }));
    const cur = this._mRadio(t)?.source;
    if (!radioEnt || !radio.length) return "";
    const grp = this._mGroup(t).map((id) => this._musicPlayers().find((p) => p.entity === id)).filter(Boolean).map((p) => this._mName(p)).join(", ") || this._mName(lead);
    return `<div class="card radiocard" style="--rn:${Math.min(radio.length, 8)}">
      <div class="chead"><h2>Radio</h2><span class="sub">Spiller i ${esc(grp)}</span></div>
      <div class="radios">${radio.map((r, n) => `<button class="radio ${cur === r.source ? "on" : ""}" data-mradio="${n}"><ha-icon icon="mdi:radio"></ha-icon>${esc(r.name)}</button>`).join("")}</div>
    </div>`;
  }

  /* ---------- Årshjul ---------- */

  _yCfg() {
    return this._config.year || {};
  }

  _yDonetick() {
    // opgave-sensorer fra Donetick-integrationen (attributter task_id + frequency_type)
    if (!this._hass || this._yCfg().donetick === false) return [];
    const users = (this._chCfg() || {}).users || this._yCfg().users || {};
    const keyOf = (a) => {
      const k = users[a.assigned_to_user_id] || users[String(a.assigned_to_user_id)];
      if (k) return [k];
      const p = this._config.people.find((x) => a.assigned_to && x.name.toLowerCase() === String(a.assigned_to).toLowerCase());
      return p ? [p.key] : [];
    };
    const unit = { days: ["dag", "dage"], weeks: ["uge", "uger"], months: ["måned", "måneder"], years: ["år", "år"] };
    const out = [];
    for (const [eid, st] of Object.entries(this._hass.states)) {
      const a = st.attributes || {};
      if (a.task_id == null || !a.frequency_type || a.is_active === false || !eid.startsWith("sensor.")) continue;
      const name = st.state && st.state !== "unknown" && st.state !== "unavailable" ? st.state : a.friendly_name || "";
      const due = a.next_due_date ? new Date(a.next_due_date) : null;
      const f = Number(a.frequency || 1);
      const ft = a.frequency_type, it = a.interval_type;
      let months = null, text = "";
      if (ft === "yearly" || (ft === "interval" && it === "years")) {
        if (due) months = [due.getMonth() + 1];
        text = ft === "yearly" || f === 1 ? "Hvert år" : `Hvert ${f}. år`;
      } else if (ft === "interval" && it === "months" && f >= 2) {
        if (due) {
          months = [];
          for (let k = 0; k < 12; k += f) months.push(((due.getMonth() + k) % 12) + 1);
        }
        text = `Hver ${f}. måned`;
      } else if (ft === "interval") {
        const u = unit[it] || ["gang", "gange"];
        text = f === 1 ? `Hver ${u[0]}` : `Hver ${f}. ${u[0]}`;
      } else {
        const wd = due ? DAY_LONG[due.getDay()] : "";
        text = { daily: "Hver dag", weekly: "Hver uge", monthly: "Hver måned", days_of_the_week: wd ? `Hver ${wd}` : "Faste ugedage", day_of_the_month: due ? `Den ${due.getDate()}. i måneden` : "Fast dato hver måned", adaptive: "Efter behov", once: due ? `Én gang · ${due.getDate()}. ${MONTHS[due.getMonth()].slice(0, 3)}` : "Én gang" }[ft] || ft;
      }
      if (ft === "once") continue;
      const ov = (this._yCfg().overrides || {})[name] || {};
      out.push({ name, who: keyOf(a), months, text, day: due ? due.getDate() : null, labels: a.labels || [], id: a.task_id, due, ent: eid, ...ov });
    }
    return out.sort((x, y) => x.name.localeCompare(y.name, "da"));
  }

  _yTasks() {
    // [{ name, months:[1..12], who:[keys], suggestion }]
    const own = (this._yCfg().tasks || []).map((t) => ({ ...t, months: (t.months || []).map(Number), who: [].concat(t.who || []) }));
    return [...this._yDonetick().filter((t) => t.months), ...own];
  }

  _ySeasons() {
    return (this._yCfg().seasons || []).map((t) => ({ ...t, from: Number(t.from), to: Number(t.to) }));
  }

  _yRhythm() {
    const own = (this._yCfg().rhythm || []).map((t) => ({ ...t, who: [].concat(t.who || []) }));
    return [...this._yDonetick().filter((t) => !t.months), ...own];
  }

  _yInSeason(t, m) {
    if (!t.from || !t.to) return true;
    return t.from <= t.to ? m >= t.from && m <= t.to : m >= t.from || m <= t.to;
  }

  _yWho(who) {
    const ps = (who || []).map((k) => this._config.people.find((p) => p.key === k)).filter(Boolean);
    if (!ps.length) return `<span class="ywho all">alle</span>`;
    return ps.map((p) => `<span class="ywho" style="background:${p.color}" title="${esc(p.name)}">${esc(p.key)}</span>`).join("");
  }

  _yWheel(now) {
    const C = 500, R1 = 490, R0 = 245;
    const cur = now.getMonth();
    const tasks = this._yTasks();
    const pt = (r, a) => [C + r * Math.sin(a), C - r * Math.cos(a)];
    const seg = (r0, r1, a0, a1) => {
      const [x0, y0] = pt(r1, a0), [x1, y1] = pt(r1, a1), [x2, y2] = pt(r0, a1), [x3, y3] = pt(r0, a0);
      const lg = a1 - a0 > Math.PI ? 1 : 0;
      return `M${x0} ${y0}A${r1} ${r1} 0 ${lg} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${lg} 0 ${x3} ${y3}Z`;
    };
    const step = (Math.PI * 2) / 12;
    let out = "";
    const sel = this._ySel ?? cur;
    const fon = this._fon();
    for (let m = 0; m < 12; m++) {
      const a0 = m * step, a1 = (m + 1) * step, am = a0 + step / 2;
      const list = tasks.filter((t) => t.months.includes(m + 1));
      const n = list.length;
      const [lx, ly] = pt(R1 - (fon ? 58 : 26), am);
      const shown = list.slice(0, n > 5 ? 4 : 5);
      // Lange navne deles over to linjer, når der er plads; ellers afkortes de.
      let free = 5 - shown.length - (n > shown.length ? 1 : 0);
      const cut = (x) => (x.length > 18 ? x.slice(0, 17).trimEnd() + "…" : x);
      const lines = shown.flatMap((t) => {
        const dot = t.suggestion ? "○" : "•";
        const at = t.name.length > 18 && free > 0 ? t.name.lastIndexOf(" ", 18) : -1;
        if (at < 1) return [{ t: `${dot} ${cut(t.name)}`, sug: t.suggestion }];
        free--;
        return [{ t: `${dot} ${t.name.slice(0, at)}`, sug: t.suggestion }, { t: cut(t.name.slice(at + 1)), sug: t.suggestion }];
      });
      if (n > shown.length) lines.push({ t: `+${n - shown.length} mere`, more: true });
      const [tx, ty] = pt(352, am);
      const lh = 21;
      const [kx, ky] = pt(330, am);
      const txt = fon ? (n ? `<text x="${kx}" y="${ky}" class="yfn" text-anchor="middle" dominant-baseline="central">${n}</text>` : "") : lines
        .map((l, k) => `<text x="${tx}" y="${ty + (k - (lines.length - 1) / 2) * lh}" class="yitem ${l.sug ? "sug" : ""} ${l.more ? "more" : ""}" text-anchor="middle" dominant-baseline="middle">${esc(l.t)}</text>`)
        .join("");
      out += `<g class="ymg ${m === cur ? "cur" : ""} ${m === sel ? "sel" : ""}" data-ymonth="${m}" role="button" tabindex="0" aria-label="${cap(MONTHS[m])}: ${n} opgaver">
        <path d="${seg(R0, R1, a0, a1)}" class="yseg ${m % 2 ? "alt" : ""}"/>
        <text x="${lx}" y="${ly}" class="ymon" text-anchor="middle" dominant-baseline="middle">${this._calm() ? cap(MONTHS[m].slice(0, 3)) : MONTHS[m].slice(0, 3).toUpperCase()}</text>
        ${txt}
      </g>`;
    }
    // sæsonbuer
    const seasons = this._ySeasons();
    seasons.slice(0, 4).forEach((t, i) => {
      const r = 222 - i * 30;
      const a0 = (t.from - 1) * step + 0.04;
      let a1 = t.to * step - 0.04;
      if (a1 <= a0) a1 += Math.PI * 2;
      const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1);
      const lg = a1 - a0 > Math.PI ? 1 : 0;
      const on = this._yInSeason(t, cur + 1);
      const id = `ys${i}`;
      out += `<path id="${id}" d="M${x0} ${y0}A${r} ${r} 0 ${lg} 1 ${x1} ${y1}" class="yarc ${on ? "on" : ""} ${t.suggestion ? "sug" : ""}" style="${t.color ? `stroke:${t.color}` : ""}"/>`;
      const mid = (((a0 + a1) / 2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      if (mid > Math.PI / 2 && mid < (Math.PI * 3) / 2) out += `<path id="${id}r" d="M${x1} ${y1}A${r} ${r} 0 ${lg} 0 ${x0} ${y0}" fill="none"/>`;
      const tid = mid > Math.PI / 2 && mid < (Math.PI * 3) / 2 ? `${id}r` : id;
      if (!fon) out += `<text class="yarct ${on ? "" : "off"}" dy="6"><textPath href="#${tid}" startOffset="50%" text-anchor="middle">${esc(t.name)}</textPath></text>`;
    });
    // nål for i dag
    const dim = new Date(now.getFullYear(), cur + 1, 0).getDate();
    const an = (cur + (now.getDate() - 0.5) / dim) * step;
    // Kun et mærke i hver kant, så viseren ikke går hen over opgaverne.
    const mark = (a, b) => { const [x0, y0] = pt(a, an), [x1, y1] = pt(b, an); return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="yneedle"/>`; };
    const [nx1, ny1] = pt(R1 + 6, an);
    out += `${mark(R0 - 8, R0 + 16)}${mark(R1 - 12, R1 + 6)}<circle cx="${nx1}" cy="${ny1}" r="9" class="ydot"/>`;
    out += `<circle cx="${C}" cy="${C}" r="${seasons.length ? 222 - Math.min(seasons.length, 4) * 30 + 4 : R0 - 10}" class="ycore"/>`;
    out += `<text x="${C}" y="${C - 6}" class="ycm" text-anchor="middle">${cap(MONTHS[cur])}</text><text x="${C}" y="${C + 34}" class="ycw" text-anchor="middle">Uge ${isoWeek(now)}</text>`;
    return `<svg viewBox="-10 -10 1020 1020" class="ywheel" role="img" aria-label="Årshjul">${out}</svg>`;
  }

  // Status/knap for en Donetick-opgave: "Klaret" når den er forfalden før "until", ellers næste dato.
  _yAct(t, until) {
    if (t.id == null || !t.due || !(this._chCfg() || {}).all) return "";
    const today = startOfDay(new Date());
    const loc = (this._chLocal || {})[String(t.id)];
    if (loc && loc.at >= today) {
      const p = this._person(loc.key);
      return `<span class="ystat ok"><ha-icon icon="mdi:check"></ha-icon>${esc(p ? p.name : "Klaret")}</span>`;
    }
    if (this._chBusy === t.id) return `<span class="ystat">…</span>`;
    if (t.due < until && t.due < addDays(today, Number((this._yCfg() || {}).done_days_before ?? 14) + 1)) return `<button class="ydone ${t.due < today ? "late" : ""}" data-ychok="${t.id}">Klaret</button>`;
    return `<span class="ystat" title="Næste gang">${t.due.getDate()}. ${MONTHS[t.due.getMonth()].slice(0, 3)}${t.due.getFullYear() !== today.getFullYear() ? ` ${t.due.getFullYear()}` : ""}</span>`;
  }

  _yMonthList(m) {
    const now = new Date();
    const y = m >= now.getMonth() ? now.getFullYear() : now.getFullYear() + 1;
    const until = new Date(y, m + 1, 1);
    const list = this._yTasks().filter((t) => t.months.includes(m + 1)).sort((a, b) => (a.day || 99) - (b.day || 99));
    if (!list.length) return `<div class="empty">Ingen faste opgaver.</div>`;
    return `<div class="ylist">${list
      .map((t) => `<div class="yrow ${t.suggestion ? "sug" : ""}"><span class="ydate">${t.day ? `${t.day}. ${MONTHS[m].slice(0, 3)}` : ""}</span><span class="yname">${esc(t.name)}</span><span class="ywhos">${this._yWho(t.who)}</span>${this._yAct(t, until)}</div>`)
      .join("")}</div>`;
  }

  _renderYear() {
    const now = new Date();
    const cur = now.getMonth();
    const m = this._ySel ?? cur, n = (m + 1) % 12;
    const rh = this._yRhythm();
    const row = (t, off) => `<div class="yrow ${t.suggestion ? "sug" : ""} ${off ? "off" : ""}"><span class="ywhos">${this._yWho(t.who)}</span><span class="yname">${esc(t.name)}</span><span class="yfreq">${esc(t.text || "")}</span>${off ? "" : this._yAct(t, addDays(startOfDay(now), 3))}</div>`;
    const byDue = (a, b) => (a.due ? a.due.getTime() : Infinity) - (b.due ? b.due.getTime() : Infinity) || a.name.localeCompare(b.name, "da");
    const inS = rh.filter((t) => this._yInSeason(t, cur + 1)).sort(byDue);
    // Uden for sæson: den, hvis sæson starter først, står øverst.
    const until = (t) => ((Number(t.from) || 1) - (cur + 1) + 12) % 12;
    const outS = rh.filter((t) => !this._yInSeason(t, cur + 1)).sort((a, b) => until(a) - until(b) || byDue(a, b));
    const rows = inS.map((t) => row(t, false)).join("") + (outS.length ? `<div class="ysep"><span>Uden for sæson</span></div>${outS.map((t) => row(t, true)).join("")}` : "");
    return `
      <section class="col ywrap"><div class="card grow ycard">${this._yWheel(now)}</div></section>
      <section class="col">
        <div class="card grow"><div class="chead"><h2>${m === cur ? "Denne måned" : "Valgt"} · ${MONTHS[m]}</h2>${m !== cur ? `<button class="mini" data-ytoday>I dag ›</button>` : ""}</div>${this._yMonthList(m)}</div>
        <div class="card grow"><div class="chead"><h2>${m === cur ? "Næste måned" : "Måneden efter"} · ${MONTHS[n]}</h2></div>${this._yMonthList(n)}</div>
      </section>
      <section class="col">
        <div class="card grow"><div class="chead"><h2>Fast rytme</h2></div>
          ${rows ? `<div class="ylist">${rows}</div>` : `<div class="empty">Ingen faste opgaver endnu.</div>`}
          <div class="ylegend">${this._fon() ? "Tallet i hjulet er antal opgaver. Tryk på en måned for at se dem. " : ""}○ / stiplet = forslag, ikke slået til endnu · Gråt = uden for sæson</div>
        </div>
      </section>`;
  }

  _renderMusic() {
    const t = this._musicTarget();
    if (!t) return `<div class="card"><div class="empty">Ingen Musik-side sat op endnu (music: i dashboardets YAML).</div></div>`;
    this._mRefs = [];
    return `<section class="col">${this._renderNowPlaying(t)}${this._renderSpeakers(t)}${this._renderRadio(t)}</section>
      <section class="col">${this._renderPicks(t)}</section>${this._mPcShow() ? `<div class="pcmobile">${this._renderPartyCorner()}</div>` : ""}${this._mAllOpen ? this._renderMAll() : ""}${this._mKoe ? this._renderMQueue() : ""}${this._mParty ? this._renderParty(t) : ""}`;
  }

  // v1.49: "Alle mine playlister" – hele Music Assistant-biblioteket, delt i Spotify og SoundCloud.
  _renderMAll() {
    const lib = this._mLib;
    const tab = this._mAllTab || "spotify";
    const its = (lib || []).filter((i) => this._mSource(i) === tab).sort((a, b) => !!b.favorite - !!a.favorite || String(a.name).localeCompare(String(b.name), "da"));
    const n = (src) => (lib || []).filter((i) => this._mSource(i) === src).length;
    const rows = lib == null
      ? `<div class="empty">Henter playlister …</div>`
      : its.length
      ? its.map((i) => { const k = this._mRef(i); return `<div class="mrow"><button class="mrowplay" data-mref="${k}" data-mclose>${this._mImg(i.image, "mrimg")}<span>${esc(String(i.name).trim())}</span></button>${this._mHeart(i, k)}</div>`; }).join("")
      : `<div class="empty">Ingen playlister fra ${tab === "spotify" ? "Spotify" : "SoundCloud"}.</div>`;
    return `<div class="overlay" data-mallclose><div class="modal mallmodal" role="dialog" aria-modal="true" aria-label="Alle mine playlister">
      <div class="chead"><h2>Alle mine playlister</h2><button class="mini" data-mallclosebtn>Luk</button></div>
      <div class="mtabs">${[["spotify", "Spotify"], ["soundcloud", "SoundCloud"]].map(([k, l]) => `<button class="mtab ${k} ${tab === k ? "on" : ""}" data-malltab="${k}"><ha-icon icon="mdi:${k}"></ha-icon>${l}<span>${n(k)}</span></button>`).join("")}</div>
      <div class="mrows">${rows}</div>
    </div></div>`;
  }

  // v1.61: musikkøen. HA's music_assistant.get_queue giver kø-ID og nuværende plads; selve listen hentes fra
  // Music Assistants API via rest_command (music.queue, standard ma_koe). Uden den vises kun "Næste" som før.
  _mQSvc(key, def) {
    const rc = (this._hass && this._hass.services && this._hass.services.rest_command) || {};
    const name = (this._config.music || {})[key] || def;
    return rc[name] ? name : null;
  }

  _mQItem(it, idx) {
    const mi = (it && it.media_item) || {};
    const img = it && it.image && it.image.path && it.image.remotely_accessible !== false ? it.image.path : (typeof mi.image === "string" ? mi.image : mi.image && mi.image.path) || "";
    const artists = (mi.artists || []).map((x) => x && x.name).filter(Boolean).join(", ");
    const uri = String(mi.uri || "");
    return {
      id: it.queue_item_id,
      idx,
      name: mi.name || it.name || "Ukendt nummer",
      artist: artists,
      image: img,
      src: /^soundcloud/.test(uri) ? "soundcloud" : /^spotify/.test(uri) ? "spotify" : "",
    };
  }

  async _mQFetch(entity, limit) {
    const q = await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "music_assistant", service: "get_queue", service_data: { entity_id: entity }, return_response: true });
    const qq = q && q.response && q.response[entity];
    if (!qq) return null;
    const cur = typeof qq.current_index === "number" ? qq.current_index : -1;
    const res = { qid: qq.queue_id, cur, total: qq.items || 0, current: qq.current_item ? this._mQItem(qq.current_item, cur) : null, next: qq.next_item ? this._mQItem(qq.next_item, cur + 1) : null, items: null };
    const svc = this._mQSvc("queue", "ma_koe");
    if (svc && qq.queue_id) {
      const r = await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "rest_command", service: svc, service_data: { queue_id: qq.queue_id, offset: cur + 1, limit }, return_response: true });
      const c = r && r.response ? r.response.content : null;
      if (r && r.response && r.response.status >= 400) throw new Error("Music Assistant svarede med fejl " + r.response.status);
      if (Array.isArray(c)) res.items = c.map((it, i) => this._mQItem(it, cur + 1 + i));
    }
    return res;
  }

  _mQOpen() {
    this._mKoe = { loading: true };
    this._render();
    this._mQLoad();
  }

  _mQClose() {
    clearTimeout(this._mQTimer);
    this._mKoe = null;
    this._render();
  }

  async _mQLoad() {
    const q = this._mKoe;
    if (!q) return;
    clearTimeout(this._mQTimer);
    const lead = this._mGroup(this._musicTarget())[0];
    try {
      const r = await this._mQFetch(lead, 50);
      if (this._mKoe !== q) return;
      Object.assign(q, r || { current: null, items: [], total: 0 }, { err: null, entity: lead });
    } catch (e) {
      console.warn("Familietavle: kø", e);
      q.err = "Køen kunne ikke hentes fra Music Assistant.";
    }
    q.loading = false;
    const st = this._st(lead);
    q.lastTitle = st && st.attributes.media_title;
    if (this._mKoe !== q) return;
    this._render();
    // Gæster kan lægge numre i kø via Party uden at nummeret skifter, så køen hentes igen hvert 10. sekund, mens den er åben.
    this._mQTimer = setTimeout(() => this._mKoe === q && !q.busy && this._mQLoad(), 10000);
  }

  async _mQAct(kind, it, extra) {
    const q = this._mKoe;
    if (!q || !q.qid || q.busy) return;
    const map = { up: ["queue_move", "ma_koe_flyt"], down: ["queue_move", "ma_koe_flyt"], next: ["queue_move", "ma_koe_flyt"], del: ["queue_delete", "ma_koe_slet"], play: ["queue_play", "ma_koe_spil"] };
    const svc = this._mQSvc(map[kind][0], map[kind][1]);
    if (!svc) return this._toast("Mangler rest_command " + map[kind][1] + " i Home Assistant.");
    const data = { queue_id: q.qid };
    if (kind === "play") data.index = it.idx;
    else data.queue_item_id = it.id;
    if (kind === "up" || kind === "down" || kind === "next") data.pos_shift = kind === "up" ? -1 : kind === "down" ? 1 : 0;
    q.busy = true;
    this._render();
    try {
      const r = await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "rest_command", service: svc, service_data: data, return_response: true });
      if (r && r.response && r.response.status >= 400) throw new Error("status " + r.response.status);
    } catch (e) {
      console.warn("Familietavle: kø " + kind, e);
      this._toast({ del: "Nummeret kunne ikke fjernes fra køen.", play: "Nummeret kunne ikke startes." }[kind] || "Nummeret kunne ikke flyttes i køen.");
    }
    setTimeout(() => { if (this._mKoe === q) { q.busy = false; this._mQLoad(); } }, 700);
  }

  _renderMQueue() {
    const q = this._mKoe;
    const canEdit = !!this._mQSvc("queue_move", "ma_koe_flyt");
    const canDel = !!this._mQSvc("queue_delete", "ma_koe_slet");
    const canPlay = !!this._mQSvc("queue_play", "ma_koe_spil");
    const st = q.entity ? this._st(q.entity) : null;
    if (!q.loading && st && st.attributes.media_title && q.lastTitle !== st.attributes.media_title) {
      q.lastTitle = st.attributes.media_title;
      setTimeout(() => this._mKoe === q && !q.busy && this._mQLoad(), 800);
    }
    const src = (it) => (it.src ? `<i class="plsrc ${it.src}"><ha-icon icon="mdi:${it.src}"></ha-icon></i>` : "");
    const txt = (it) => `<span class="mqtxt"><b>${esc(it.name)}</b><small>${esc(it.artist)}</small></span>`;
    const items = q.items || (q.next ? [q.next] : []);
    const rows = items.map((it, i) => `<div class="mqrow">
        <button class="mqplay" ${canPlay ? `data-mqact="play" data-mqi="${i}"` : "disabled"} aria-label="Spil nu: ${esc(it.name)}"><span class="mqnum">${i + 1}</span><b class="mqimgw">${this._mImg(it.image, "mrimg")}${src(it)}</b>${txt(it)}</button>
        ${q.items ? `<div class="mqbtns">
          ${canEdit ? `<button class="mqb" data-mqact="up" data-mqi="${i}" ${i === 0 ? "disabled" : ""} aria-label="Ét trin op"><ha-icon icon="mdi:chevron-up"></ha-icon></button>
          <button class="mqb" data-mqact="down" data-mqi="${i}" ${i === items.length - 1 ? "disabled" : ""} aria-label="Ét trin ned"><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          <button class="mqb" data-mqact="next" data-mqi="${i}" ${i === 0 ? "disabled" : ""} aria-label="Spil som næste" title="Spil som næste"><ha-icon icon="mdi:playlist-play"></ha-icon></button>` : ""}
          ${canDel ? `<button class="mqb mqdel" data-mqact="del" data-mqi="${i}" aria-label="Fjern fra køen"><ha-icon icon="mdi:trash-can-outline"></ha-icon></button>` : ""}
        </div>` : ""}
      </div>`).join("");
    const more = q.items && q.total > q.cur + 1 + q.items.length ? `<div class="mqmore">+ ${q.total - (q.cur + 1 + q.items.length)} numre mere i køen</div>` : "";
    const body = q.loading && !q.current && !q.items
      ? `<div class="empty">Henter køen …</div>`
      : q.err
      ? `<div class="empty">${esc(q.err)}</div>`
      : `${q.current ? `<div class="mqnow"><span class="mqlbl">Spiller nu</span><div class="mqrow cur"><b class="mqimgw">${this._mImg(q.current.image, "mrimg")}${src(q.current)}</b>${txt(q.current)}</div></div>` : ""}
         <div class="mqlbl">Næste i køen${q.total ? ` <span>(${Math.max(0, q.total - q.cur - 1)})</span>` : ""}</div>
         ${rows || `<div class="empty">Køen er tom. Vælg en playliste, eller lad gæsterne lægge numre i kø via Party.</div>`}${more}
         ${!q.items ? `<div class="mqhint">Hele køen kræver rest_command ma_koe i Home Assistant.</div>` : ""}`;
    return `<div class="overlay" data-mqclose><div class="modal mallmodal mqmodal ${q.busy ? "busy" : ""}" role="dialog" aria-modal="true" aria-label="Musikkø">
      <div class="chead"><h2>Kø</h2><span class="sub">${esc(this._mName(this._musicTarget()))}</span><button class="mini" data-mqclosebtn>Luk</button></div>
      <div class="mrows">${body}</div>
    </div></div>`;
  }

  _bindMQueue() {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-mqopen]").forEach((b) => b.addEventListener("click", () => this._mQOpen()));
    const ov = root.querySelector("[data-mqclose]");
    if (!ov) return;
    ov.addEventListener("click", (e) => { if (e.target === ov) this._mQClose(); });
    ov.querySelector("[data-mqclosebtn]").addEventListener("click", () => this._mQClose());
    ov.querySelectorAll("[data-mqact]").forEach((b) => b.addEventListener("click", () => {
      const q = this._mKoe;
      const it = q && q.items && q.items[Number(b.getAttribute("data-mqi"))];
      if (!it) return;
      const kind = b.getAttribute("data-mqact");
      if (kind === "del") {
        this._confirm = { confirm: `Fjern «${it.name}» fra køen?`, run: () => this._mQAct("del", it) };
        this._render();
      } else this._mQAct(kind, it);
    }));
  }

  // v1.51: Wi-Fi-QR. Netværksnavn i config (music.wifi.ssid), kode fra en hjælper (music.wifi.password = input_text…).
  _mWifi() {
    const w = (this._config.music || {}).wifi;
    if (!w || !w.ssid) return null;
    const val = (x) => { if (!x) return ""; const st = /^[a-z_]+\.[a-z0-9_]+$/.test(x) ? this._st(x) : null; return st ? (["unknown", "unavailable"].includes(st.state) ? "" : st.state) : /^[a-z_]+\.[a-z0-9_]+$/.test(x) ? "" : x; };
    const ssid = val(w.ssid), pw = val(w.password);
    if (!ssid || (w.password && !pw)) return null;
    const e = (x) => String(x).replace(/([\\;,:"])/g, "\\$1");
    const sec = pw ? w.security || "WPA" : "nopass";
    return { ssid, qr: `WIFI:T:${sec};S:${e(ssid)};${pw ? `P:${e(pw)};` : ""}${w.hidden ? "H:true;" : ""};` };
  }

  _mPcShow() {
    const c = this._mPc;
    return !!(c && c.url && this._config.music && this._config.music.party_corner !== false && !this._mParty);
  }

  async _mPcLoad() {
    const m = this._config.music || {};
    this._mPc = Object.assign(this._mPc || {}, { t: Date.now() });
    try {
      const r = await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "rest_command", service: m.party_url || "ma_party_url", service_data: {}, return_response: true });
      let c = r && r.response ? r.response.content : null;
      if (c && typeof c === "object") c = c.result ?? null;
      const url = typeof c === "string" && /^https?:\/\//.test(c) ? c : null;
      if (url !== this._mPc.url) { this._mPc.url = url; if (this._page === "music") this._render(); }
    } catch (e) {
      console.warn("Familietavle: party/url (hjørne)", e);
    }
  }

  _renderPartyCorner() {
    if (!this._mPartyOn() || (this._config.music || {}).party_corner === false) return "";
    if (!this._mPc || Date.now() - this._mPc.t > 60000) setTimeout(() => this._mPcLoad(), 0);
    if (!this._mPcShow()) return "";
    const w = this._mWifi();
    return `<button class="pcorner" data-mparty aria-label="Party – tryk for at forstørre">
      <div class="pcqrs">
        ${w ? `<div class="pcq"><div class="pcbox">${ftQrSvg(w.qr)}</div><b>1. Wi-Fi</b><small>${esc(w.ssid)}</small></div>` : ""}
        <div class="pcq"><div class="pcbox">${ftQrSvg(this._mPc.url)}</div><b>${w ? "2. " : ""}Vælg musik</b><small>Scan med kameraet</small></div>
      </div>
    </button>`;
  }

  _mPartyOn() {
    const rc = (this._hass && this._hass.services && this._hass.services.rest_command) || {};
    return !!rc[(this._config.music || {}).party_url || "ma_party_url"];
  }

  async _mPartyLoad() {
    const m = this._config.music || {};
    const p = this._mParty;
    if (!p) return;
    p.loading = true;
    try {
      const r = await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "rest_command", service: m.party_url || "ma_party_url", service_data: {}, return_response: true });
      let c = r && r.response ? r.response.content : null;
      if (c && typeof c === "object") c = c.result ?? null;
      p.url = typeof c === "string" && /^https?:\/\//.test(c) ? c : null;
      this._mPc = { url: p.url, t: Date.now() };
      p.err = r && r.response && r.response.status >= 400 ? "Music Assistant svarede med fejl " + r.response.status : null;
    } catch (e) {
      console.warn("Familietavle: party/url", e);
      p.err = "Kunne ikke hente Party-linket fra Music Assistant.";
    }
    try {
      const lead = this._mGroup(this._musicTarget())[0];
      // v1.61: de næste numre i køen (kun visning – gæster styrer køen fra deres egen telefon).
      const r = await this._mQFetch(lead, 8);
      p.up = r ? r.items || (r.next ? [r.next] : []) : [];
    } catch (e) {
      p.up = null;
    }
    p.loading = false;
    const lst = this._st(this._mGroup(this._musicTarget())[0]);
    p.lastTitle = lst && lst.attributes.media_title;
    // v1.71: tegn kun om, når noget er ændret, så sangteksten ikke forstyrres hvert 15. sekund.
    const sig = JSON.stringify([p.url, p.err, p.up]);
    if (this._mParty === p && (p.busy || p.sig !== sig)) this._render();
    p.sig = sig;
    clearTimeout(this._mPTimer);
    this._mPTimer = setTimeout(() => this._mParty === p && !p.busy && this._mPartyLoad(), 15000);
  }

  async _mPartySet(on) {
    const m = this._config.music || {};
    const p = this._mParty;
    if (!p || p.busy) return;
    p.busy = true;
    this._render();
    try {
      await this._hass.callService("rest_command", m.party_toggle || "ma_party_til_fra", { til: on });
    } catch (e) {
      console.warn("Familietavle: party til/fra", e);
      this._toast("Gæsteadgang kunne ikke ændres i Music Assistant.");
    }
    setTimeout(async () => { await this._mPartyLoad(); p.busy = false; this._render(); }, 1200);
  }

  _renderParty(t) {
    const p = this._mParty;
    const st = this._st(this._mGroup(t)[0]) || this._st(t.entity);
    const a = (st && st.attributes) || {};
    const has = st && (st.state === "playing" || st.state === "paused") && !this._isInput(st) && a.media_title;
    const rc = (this._hass.services && this._hass.services.rest_command) || {};
    const canToggle = !!rc[(this._config.music || {}).party_toggle || "ma_party_til_fra"];
    const on = !!p.url;
    const local = on && /^https?:\/\/(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|[^/]*\.local\b)/.test(p.url);
    const w = on ? this._mWifi() : null;
    const cover = has ? a.entity_picture_local || a.entity_picture : "";
    const up = (p.up || []).slice(0, 8);
    const canPlay = !!this._mQSvc("queue_play", "ma_koe_spil");
    if (!p.loading && has && p.lastTitle !== a.media_title) {
      p.lastTitle = a.media_title;
      setTimeout(() => this._mParty === p && this._mPartyLoad(), 800);
    }
    return `<div class="party" role="dialog" aria-modal="true" aria-label="Party">
      <div class="pbg"></div>
      <div class="ptopbar">
        ${this._lyAdj(has ? a : null)}
        ${this._pvHtml(t)}
        ${canToggle ? `<button class="ptoggle ${on ? "on" : ""}" data-mpartyset="${on ? 0 : 1}" ${p.busy ? "disabled" : ""}><span class="sw ${on ? "on" : ""}"></span>Gæsteadgang ${on ? "slået til" : "slået fra"}</button>` : ""}
        <button class="pclose" data-mpartyclose aria-label="Luk"><ha-icon icon="mdi:close"></ha-icon></button>
      </div>
      <div class="pbody">
        <div class="ply">${this._lyHtml(has ? a : null)}</div>
        <div class="pnow">
          ${this._mImg(cover, "pcover")}
          <div>
            <div class="ptitle">${esc(has ? a.media_title : "Ingen musik lige nu")}</div>
            <div class="partist">${esc(has ? a.media_artist || "" : "Start en playliste, eller lad gæsterne vælge")}</div>
          </div>
        </div>
        <div class="pqueue">${up.length ? `<span class="pqlbl">Næste i køen</span>${up.map((it, i) => `<button class="pnext ${i ? "" : "first"} ${p.play === it.id && it.id ? "go" : ""}" ${canPlay && it.id && !p.play ? `data-ppl="${i}"` : "disabled"} aria-label="Spil nu: ${esc(it.name || "")}"><span class="pqn">${i + 1}</span>${this._mImg(it.image, "pnimg")}<div><b>${esc(it.name || "")}</b><small>${p.play === it.id && it.id ? "Starter …" : esc(it.artist || "")}</small></div></button>`).join("")}` : ""}</div>
        <div class="pqr">
          ${on ? `${w ? `<div class="pqi"><div class="qrbox">${ftQrSvg(w.qr)}</div><div><div class="pqrtxt">1. Wi-Fi</div><div class="pqrsub">${esc(w.ssid)}</div></div></div>` : ""}<div class="pqi"><div class="qrbox">${ftQrSvg(p.url)}</div><div><div class="pqrtxt">${w ? "2. " : ""}Vælg musik</div><div class="pqrsub">${!w && local ? "Kræver vores Wi-Fi" : "Scan med kameraet"}</div></div></div>`
          : p.loading && !p.sig ? "" : `<div class="pmsg"><b>Gæsteadgang er slået fra</b>${canToggle ? "Slå den til øverst, så kommer QR-koden frem." : "Slå Guest Access til i Music Assistant › Party (øverst til højre)."}${p.err ? `<small>${esc(p.err)}</small>` : ""}</div>`}
        </div>
      </div>
    </div>`;
  }

  // ---- v1.71: sangtekst på Party. Teksterne hentes fra lrclib.net (gratis, uden nøgle); kun titel og kunstner sendes.
  _lyKey(a) {
    return a && a.media_title ? [a.media_title, a.media_artist || "", Math.round(a.media_duration || 0)].join("|") : null;
  }

  // Teksten til sangen: { sync: [{ t, x }] } følger musikken, { plain } gør ikke, {} = findes ikke, null = hentes stadig.
  _lyGet(a) {
    const k = this._lyKey(a);
    if (!k) return null;
    const c = (this._lyC = this._lyC || new Map());
    const hit = c.get(k);
    if (hit && !(hit.err && Date.now() - hit.err > 60000)) return hit.v;
    const e = { v: hit ? hit.v : null };
    c.set(k, e);
    if (c.size > 60) c.delete(c.keys().next().value);
    this._lyFetch(a)
      .then((v) => (e.v = v))
      .catch((x) => {
        console.warn("Familietavle: sangtekst", x);
        e.err = Date.now();
        e.v = { fail: true };
      })
      .then(() => {
        const st = this._mParty && this._lyLead && this._st(this._lyLead);
        if (st && this._lyKey(st.attributes) === k) this._render();
      });
    return e.v;
  }

  async _lyFetch(a) {
    const get = async (q) => {
      const r = await fetch("https://lrclib.net/api/search?" + new URLSearchParams(q), { signal: AbortSignal.timeout(12000) });
      if (!r.ok) throw new Error("lrclib " + r.status);
      const l = await r.json();
      return Array.isArray(l) ? l : [];
    };
    const norm = (x) => String(x || "").toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, "");
    // "(feat. …)", "- Remastered 2011" o.l. står sjældent i titlen hos lrclib. "Remix" beholdes, for det er en anden sang.
    const clean = (x) => String(x).replace(/\s*[([][^)\]]*\b(feat|ft|with|official|lyrics?|video|audio|remaster(ed)?)\b[^)\]]*[)\]]/gi, "").replace(/\s+-\s+[^-]*\bremaster(ed)?\b.*$/i, "").replace(/\s+(feat|ft)\.?\s.*$/i, "").trim() || String(x);
    const first = (x) => String(x || "").split(/[\/;,]/)[0].trim();
    const title = clean(a.media_title);
    const dur = Number(a.media_duration) || 0;
    const tries = [[title, first(a.media_artist)]];
    const m = title.match(/^(.+?)\s+[-–]\s+(.+)$/); // SoundCloud: "Kunstner - Titel"
    if (m) tries.push([m[2], first(m[1])]);
    let plain = null;
    for (const [t, ar] of tries) {
      if (!t || !ar) continue;
      const nt = norm(t), na = norm(ar);
      const like = (x, y) => !!x && !!y && (x.includes(y) || y.includes(x));
      const hits = (await get({ track_name: t, artist_name: ar }))
        .filter((h) => like(norm(h.trackName), nt) && like(norm(h.artistName), na))
        .map((h) => ({ h, d: dur && h.duration ? Math.abs(h.duration - dur) : 99 }))
        .sort((x, y) => x.d - y.d);
      // Tiderne passer kun, når det er samme udgave af sangen, dvs. samme længde.
      for (const { h, d } of hits) {
        const sync = d <= 3 && h.syncedLyrics ? this._lyParse(h.syncedLyrics) : [];
        if (sync.length) return { sync };
      }
      const pl = hits.find((x) => x.h.plainLyrics);
      if (pl && !plain) plain = pl.h.plainLyrics;
    }
    return plain ? { plain } : {};
  }

  _lyParse(lrc) {
    const out = [];
    for (const l of String(lrc).split(/\r?\n/)) {
      const ts = [...l.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];
      const x = l.replace(/\[[^\]]*\]/g, "").replace(/<\d+:[\d.]+>/g, "").trim();
      for (const t of ts) out.push({ t: Number(t[1]) * 60 + Number(t[2]), x });
    }
    out.sort((x, y) => x.t - y.t);
    return out.filter((l, i) => l.x || (i && out[i - 1].x)); // højst én pause ad gangen
  }

  _lyHtml(a) {
    if (!a) return "";
    const v = this._lyGet(a);
    if (!v) return "";
    if (v.sync) return `<div class="lylist">${v.sync.map((l) => `<p>${esc(l.x || "♪")}</p>`).join("")}</div>`;
    if (v.plain) return `<div class="lyplain"><small>Teksten følger ikke musikken i denne sang</small>${esc(v.plain)}</div>`;
    return `<div class="lynone">${v.fail ? "Sangteksten kunne ikke hentes" : "Ingen sangtekst til denne sang"}</div>`;
  }

  _lyOff() {
    if (this._lyO == null) {
      try { this._lyO = Number(localStorage.getItem("ft_lyrics")) || 0; } catch (e) { this._lyO = 0; }
    }
    return this._lyO;
  }

  _lyAdj(a) {
    const v = a && this._lyGet(a);
    if (!v || !v.sync) return "";
    const o = this._lyOff();
    return `<div class="lyadj"><span>Teksten vises</span><button data-lyoff="-0.5">Senere</button><button data-lyoff="0.5">Tidligere</button><span class="lyo">${o ? `${String(Math.abs(o)).replace(".", ",")} s ${o > 0 ? "tidligere" : "senere"}` : ""}</span></div>`;
  }

  // Hvor langt er sangen? Music Assistant melder hele sekunder (rundet ned) og kun af og til, så imellem regnes der videre.
  _lyPos(st, k) {
    const a = st.attributes;
    if (a.media_position == null) return null;
    if (st.state !== "playing") { this._lyA = null; return a.media_position; }
    const b = a.media_position - Date.parse(a.media_position_updated_at) / 1000;
    if (!Number.isFinite(b)) return null;
    const c = this._lyA;
    // Nedrundingen gør målingen op til 1 s for lav, så den højeste af flere tætte målinger er den bedste.
    if (!c || c.k !== k || Math.abs(b - c.b) > 1.2) this._lyA = { k, b };
    else if (b > c.b) c.b = b;
    return this._lyA.b + Date.now() / 1000;
  }

  _lyBind(lead) {
    const root = this.shadowRoot;
    this._lyLead = lead.entity;
    root.querySelectorAll("[data-lyoff]").forEach((b) => b.addEventListener("click", () => {
      this._lyO = Math.max(-10, Math.min(10, this._lyOff() + Number(b.getAttribute("data-lyoff"))));
      try { localStorage.setItem("ft_lyrics", String(this._lyO)); } catch (e) {}
      this._render();
    }));
    root.querySelectorAll("[data-ppl]").forEach((b) => b.addEventListener("click", () => {
      const it = (this._mParty.up || [])[Number(b.getAttribute("data-ppl"))];
      if (it) this._pPlay(lead, it);
    }));
    // Skærmen kan blive tegnet om midt i et tryk, når lydstyrken ændrer sig. Derfor virker knapperne, så snart de røres.
    const mu = root.querySelector("[data-pmute]");
    if (mu) mu.addEventListener("click", () => { const g = this._mGroup(lead); this._muteSet(g, !this._muted(g)); this._render(); });
    root.querySelectorAll("[data-pvol]").forEach((b) => {
      const go = () => this._pvStep(this._mGroup(lead), Number(b.getAttribute("data-pvol")));
      b.addEventListener("pointerdown", (e) => { if (!e.button) go(); });
      b.addEventListener("click", (e) => { if (!e.detail) go(); }); // tastatur
    });
    this._lyBg();
    this._lyDraw(true);
  }

  // v1.72: tryk på en sang i Party-køen spiller den med det samme. Den flyttes først op forrest, så sangene foran den ikke
  // ryger ud, men kommer bagefter. Køen kan have ændret sig siden den blev tegnet, så pladsen slås op lige før start.
  async _pPlay(lead, it) {
    const p = this._mParty;
    if (!p || p.play) return;
    p.play = it.id;
    this._render();
    const call = async (svc, data) => {
      const r = await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "rest_command", service: svc, service_data: data, return_response: true });
      if (r && r.response && r.response.status >= 400) throw new Error("status " + r.response.status);
    };
    const find = async () => {
      const q = await this._mQFetch(lead.entity, 50);
      const l = (q && (q.items || (q.next ? [q.next] : []))) || [];
      const n = l.findIndex((x) => x.id === it.id);
      if (n < 0) throw new Error("ikke i køen længere");
      return { q, n, idx: l[n].idx };
    };
    try {
      let f = await find();
      const move = this._mQSvc("queue_move", "ma_koe_flyt");
      if (f.n > 0 && move) {
        // Music Assistant afviser at flytte en sang, den allerede har gjort klar som den næste. Så spilles den bare.
        await call(move, { queue_id: f.q.qid, queue_item_id: it.id, pos_shift: 0 }).catch((e) => console.warn("Familietavle: party flyt", e));
        f = await find();
      }
      const play = () => call(this._mQSvc("queue_play", "ma_koe_spil"), { queue_id: f.q.qid, index: f.idx });
      const cold = this._st(lead.entity)?.state !== "playing";
      await play();
      if (cold) this._mWatch(lead, () => play().catch((e) => console.warn("Familietavle: party spil", e)));
    } catch (e) {
      console.warn("Familietavle: party spil", e);
      this._toast(`«${it.name}» kunne ikke startes.`);
    }
    setTimeout(() => {
      p.play = null;
      p.sig = null; // tegn altid om, så "Starter …" forsvinder
      if (this._mParty === p) this._mPartyLoad();
    }, 1200);
  }

  // v1.72: lydstyrke på Party. Tallet er den højeste i gruppen, og alle højttalere i gruppen følger med.
  _pvNow(ids) {
    const w = this._pvW && Date.now() - this._pvW.at < 3000 ? this._pvW.v : {}; // det, der lige er sendt, men ikke meldt tilbage
    return ids.map((id) => w[id] ?? Math.round(this._mVol(this._musicPlayers().find((x) => x.entity === id)) * 100));
  }

  _pvHtml(t) {
    const v = Math.max(...this._pvNow(this._mGroup(t)));
    const m = this._muted(this._mGroup(t));
    return `<div class="pvol ${m ? "moff" : ""}" role="group" aria-label="Lydstyrke"><button data-pvol="-2" aria-label="Skru ned"><ha-icon icon="mdi:volume-minus"></ha-icon></button><b>${v}</b><button data-pvol="2" aria-label="Skru op"><ha-icon icon="mdi:volume-plus"></ha-icon></button><button class="pmute ${m ? "on" : ""}" data-pmute aria-pressed="${m}" aria-label="${m ? "Slå lyden til" : "Slå lyden fra"}"><ha-icon icon="mdi:${m ? "volume-off" : "volume-high"}"></ha-icon></button></div>`;
  }

  // Lyd slået fra. I gruppe kan Music Assistant eller HEOS stå med en gammel værdi, så den seneste ændring gælder,
  // enten meldt af en af dem eller sendt herfra.
  _muteTrack() {
    const seen = (this._muSeen = this._muSeen || {});
    const val = (this._muVal = this._muVal || {});
    for (const p of this._musicPlayers()) {
      for (const id of [p.radio_entity, p.entity]) {
        const m = id && this._st(id)?.attributes.is_volume_muted;
        if (m == null) continue;
        if (seen[id] != null && seen[id] !== m) val[p.entity] = m;
        seen[id] = m;
      }
      if (val[p.entity] == null) val[p.entity] = !!this._mVolSt(p)?.attributes.is_volume_muted;
    }
  }

  _muted(ids) {
    return ids.length > 0 && ids.every((id) => (this._muVal || {})[id]);
  }

  _muteSet(ids, on) {
    for (const id of ids) {
      if (!on && !this._muVal[id]) continue;
      this._muVal[id] = on;
      this._svc("media_player", "volume_mute", { entity_id: id, is_volume_muted: on });
    }
  }

  _pvStep(ids, d) {
    if (d > 0) this._muteSet(ids, false); // skruer man op, vil man høre noget
    const now = this._pvNow(ids);
    const top = Math.max(...now);
    const off = top + d <= 0;
    const w = { at: Date.now(), v: {} };
    ids.forEach((id, i) => {
      // Lige tal som resten af tavlen. En stille højttaler i gruppen bliver først helt tavs, når hele gruppen gør det.
      const v = off ? 0 : Math.min(100, Math.max(now[i] > 0 ? 2 : 0, (d > 0 ? Math.floor(now[i] / 2) : Math.ceil(now[i] / 2)) * 2 + d));
      w.v[id] = v;
      if (v !== now[i]) this._svc("media_player", "volume_set", { entity_id: id, volume_level: v / 100 });
    });
    this._pvW = w;
    const b = this.shadowRoot.querySelector(".pvol b");
    if (b) b.textContent = Math.max(...Object.values(w.v));
    clearTimeout(this._pvT);
    this._pvT = setTimeout(() => this._mParty && this._render(), 3100);
  }

  // Coveret som baggrund: tegnes én gang meget småt og strækkes, så skærmen ikke skal regne på en stor sløring.
  _lyBg() {
    const box = this.shadowRoot.querySelector(".pbg");
    const img = this.shadowRoot.querySelector("img.pcover");
    if (!box) return;
    const src = img ? img.src : "";
    const old = this._lyCv;
    if (old && old.src === src) return void box.append(old.cv);
    if (old && src) box.append(old.cv);
    if (!src) return void (this._lyCv = null);
    const im = new Image();
    im.onload = () => {
      const mk = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
      const sm = mk(16, 9), cv = mk(320, 180);
      const s = sm.getContext("2d"), c = cv.getContext("2d");
      const h = (im.naturalWidth * 9) / 16;
      s.imageSmoothingQuality = c.imageSmoothingQuality = "high";
      s.drawImage(im, 0, (im.naturalHeight - h) / 2, im.naturalWidth, h, 0, 0, 16, 9);
      c.drawImage(sm, 0, 0, 320, 180);
      c.fillStyle = "rgba(0,0,0,.6)";
      c.fillRect(0, 0, 320, 180);
      const now = this.shadowRoot.querySelector("img.pcover");
      if (!now || now.src !== src) return;
      this._lyCv = { src, cv };
      this.shadowRoot.querySelector(".pbg").replaceChildren(cv);
    };
    im.src = src;
  }

  // Flytter kun teksten, når en ny linje begynder; imellem linjerne sker der intet.
  _lyDraw(still) {
    clearTimeout(this._lyT);
    const list = this.shadowRoot.querySelector(".lylist");
    const st = this._mParty && this._lyLead && this._st(this._lyLead);
    if (!list || !st) return;
    const v = this._lyGet(st.attributes);
    if (!v || !v.sync || v.sync.length !== list.children.length) return;
    const raw = this._lyPos(st, this._lyKey(st.attributes));
    const pos = raw == null ? -1 : raw + this._lyOff();
    let i = -1;
    while (i + 1 < v.sync.length && v.sync[i + 1].t <= pos) i++;
    if (still || list._i !== i) {
      list._i = i;
      const cur = list.children[Math.max(0, i)];
      [...list.children].forEach((e, n) => { const c = n === i ? "on" : Math.abs(n - i) === 1 ? "near" : ""; if (e.className !== c) e.className = c; });
      list.style.transition = still ? "none" : "";
      list.style.transform = `translateY(${Math.round(list.parentElement.clientHeight * 0.4 - cur.offsetTop - cur.offsetHeight / 2)}px)`;
    }
    if (st.state !== "playing" || raw == null) return; // næste melding fra Home Assistant tegner igen
    const next = v.sync[i + 1];
    if (next) this._lyT = setTimeout(() => this._lyDraw(), Math.max(30, Math.min(5000, (next.t - pos) * 1000 + 10)));
  }

  _bindMusic() {
    const root = this.shadowRoot;
    const t = this._musicTarget();
    if (!t) return;
    const m = this._config.music || {};
    const lead = this._musicPlayers().find((p) => p.entity === this._mGroup(t)[0]) || t;
    root.querySelectorAll("[data-mtarget]").forEach((b) =>
      b.addEventListener("click", () => {
        this._mTarget = b.getAttribute("data-mtarget");
        this._render();
      })
    );
    root.querySelectorAll("[data-mctl]").forEach((b) => b.addEventListener("click", () => {
      const svc = b.getAttribute("data-mctl");
      const starts = svc === "media_play" || (svc === "media_play_pause" && this._st(lead.entity)?.state !== "playing");
      this._mSvc("media_player", svc, { entity_id: lead.entity });
      if (starts) this._mWatch(lead, () => this._mSvc("media_player", "media_play", { entity_id: lead.entity }));
    }));
    const mrt = root.querySelector("[data-mradtoggle]");
    if (mrt) mrt.addEventListener("click", () => { const r = this._mRadio(t); if (r) this._mRadioToggle(r); });
    clearTimeout(this._mRadT);
    if (mrt) this._mRadT = setTimeout(() => this._mRadioDraw(), 15000);
    root.querySelectorAll("[data-mvol]").forEach((r) => {
      const num = r.parentElement.querySelector(".volnum");
      r.addEventListener("pointerdown", () => (this._mDrag = true));
      r.addEventListener("pointercancel", () => (this._mDrag = false));
      r.addEventListener("input", () => {
        num.textContent = r.value;
        r.style.setProperty("--v", r.value + "%");
      });
      r.addEventListener("change", () => {
        this._mDrag = false;
        this._muteSet([r.getAttribute("data-mvol")], false);
        this._svc("media_player", "volume_set", { entity_id: this._mVolEnt(r.getAttribute("data-mvol")), volume_level: Number(r.value) / 100 });
      });
    });
    const mm = root.querySelector("[data-mmaster]");
    if (mm) {
      const num = mm.parentElement.querySelector(".volnum");
      mm.addEventListener("pointerdown", () => (this._mDrag = true));
      mm.addEventListener("pointercancel", () => (this._mDrag = false));
      mm.addEventListener("input", () => { num.textContent = mm.value; mm.style.setProperty("--v", mm.value + "%"); });
      mm.addEventListener("change", () => {
        this._mDrag = false;
        const from = Number(mm.getAttribute("data-mmaster")) / 100;
        const to = Number(mm.value) / 100;
        this._muteSet(this._mGroup(t), false);
        for (const id of this._mGroup(t)) {
          const v = this._mVol(this._musicPlayers().find((p) => p.entity === id));
          const nv = from > 0 ? Math.min(1, Math.max(0, v * (to / from))) : to;
          this._svc("media_player", "volume_set", { entity_id: id, volume_level: Math.max(to > 0 && v > 0 ? 2 : 0, Math.round(nv * 50) * 2) / 100 }); // v1.68: altid lige tal
        }
      });
    }
    root.querySelectorAll("[data-mgroup]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-mgroup");
        const ps = this._musicPlayers();
        const ge = this._mGrpEnt(ps.find((x) => x.entity === id));
        if (this._mGroup(t).includes(id)) this._svc("media_player", "unjoin", { entity_id: ge });
        else this._svc("media_player", "join", { entity_id: this._mGrpEnt(lead), group_members: [ge] });
      })
    );
    root.querySelectorAll("[data-mref]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = (this._mRefs || [])[Number(b.getAttribute("data-mref"))];
        if (!i) return;
        if (b.hasAttribute("data-mclose")) { this._mAllOpen = false; this._render(); }
        const play = () => this._mSvc("music_assistant", "play_media", { entity_id: lead.entity, media_id: i.uri, media_type: i.media_type || "playlist", enqueue: "replace" }).then(() => this._mStay(lead));
        play();
        this._mWatch(lead, play);
      })
    );
    root.querySelectorAll("[data-mfav]").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const i = (this._mRefs || [])[Number(b.getAttribute("data-mfav"))];
        if (i) this._mToggleFav(i);
      })
    );
    root.querySelectorAll("[data-mshuffle]").forEach((b) => b.addEventListener("click", () => this._mSvc("media_player", "shuffle_set", { entity_id: lead.entity, shuffle: b.getAttribute("data-mshuffle") !== "1" })));
    const mao = root.querySelector("[data-mallopen]");
    if (mao) mao.addEventListener("click", () => { this._mAllOpen = true; this._render(); });
    const mac = root.querySelector("[data-mallclose]");
    if (mac) {
      mac.addEventListener("click", (e) => { if (e.target === mac) { this._mAllOpen = false; this._render(); } });
      mac.querySelector("[data-mallclosebtn]").addEventListener("click", () => { this._mAllOpen = false; this._render(); });
    }
    root.querySelectorAll("[data-malltab]").forEach((b) => b.addEventListener("click", () => { this._mAllTab = b.getAttribute("data-malltab"); this._render(); }));
    this._bindMQueue();
    root.querySelectorAll("[data-mparty]").forEach((mpo) => mpo.addEventListener("click", () => { this._mParty = { loading: true }; this._armReturn(); this._render(); this._mPartyLoad(); }));
    const mpc = root.querySelector("[data-mpartyclose]");
    if (mpc) mpc.addEventListener("click", () => { this._mParty = null; clearTimeout(this._lyT); this._armReturn(); this._render(); });
    if (this._mParty) this._lyBind(lead);
    const mps = root.querySelector("[data-mpartyset]");
    if (mps) mps.addEventListener("click", () => this._mPartySet(mps.getAttribute("data-mpartyset") === "1"));
    const msi = root.getElementById("msearch");
    if (msi) {
      msi.addEventListener("input", () => {
        this._mQ = msi.value;
        clearTimeout(this._mQT);
        if (msi.value.trim().length < 2) {
          this._mRes = null;
          this._mQT = setTimeout(() => this._render(), 300);
          return;
        }
        // v1.68: vent på en rigtig skrivepause og mindst 3 tegn, så halve ord ikke lægger sig i kø hos Spotify. Enter søger straks.
        if (msi.value.trim().length >= 3) this._mQT = setTimeout(() => this._mDoSearch(this._mQ || ""), 800);
      });
      msi.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { clearTimeout(this._mQT); this._mDoSearch(msi.value); msi.blur(); }
        if (e.key === "Escape") { this._mQ = ""; this._mRes = null; this._render(); }
      });
    }
    root.querySelectorAll("[data-mkind]").forEach((b) =>
      b.addEventListener("click", () => {
        const k = b.getAttribute("data-mkind");
        if (k === (this._mKind || "playlist")) return;
        this._mKind = k;
        this._mRes = null;
        if ((this._mQ || "").trim().length >= 2) this._mDoSearch(this._mQ);
        else this._render();
      })
    );
    root.querySelectorAll("[data-mtrack]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = (this._mTracks || [])[Number(b.getAttribute("data-mtrack"))];
        if (!i) return;
        if (b.getAttribute("data-mten") === "next") return this._mPlayTrack(i, "next", lead);
        // v1.73: "Spil nu" afbryder sangen, og Music Assistant kan springe den næste i køen over (den er hentet på forhånd). Spørg, når noget er i gang.
        if (!["playing", "paused", "buffering"].includes(this._st(lead.entity)?.state)) return this._mPlayTrack(i, "play", lead);
        this._confirm = { confirm: `Spil «${i.name}» nu? Sangen, der er i gang, bliver afbrudt, og den næste i køen kan blive sprunget over.`, run: () => this._mPlayTrack(i, "play", lead) };
        this._render();
      })
    );
    const msc = root.querySelector("[data-msclear]");
    if (msc) msc.addEventListener("click", () => { clearTimeout(this._mQT); this._mQ = ""; this._mRes = null; this._render(); });
    root.querySelectorAll("[data-mradio]").forEach((b) =>
      b.addEventListener("click", () => {
        const src = lead.radio_entity ? this._st(lead.radio_entity)?.attributes.source_list || [] : [];
        const list = (m.radio || src.filter((s) => !/ - /.test(s))).map((r) => (typeof r === "string" ? r : r.source || r.name));
        const s = list[Number(b.getAttribute("data-mradio"))];
        if (s && lead.radio_entity) this._mPlayRadio(lead, s);
      })
    );
  }

  /* ---------- Hjemmet ---------- */

  _houseEntities() {
    const out = [];
    for (const sec of (this._config.house && this._config.house.sections) || [])
      for (const t of sec.tiles || [])
        for (const k of ["entity", "phase", "time_left", "program", "planned", "status", "state", "battery"]) if (t[k]) out.push(t[k]);
    return out;
  }

  _st(id) {
    return id && this._hass ? this._hass.states[id] : undefined;
  }

  _act(label, run, confirm, cls) {
    const i = this._hActions.push({ run, confirm }) - 1;
    return `<button class="hbtn ${cls || ""}" data-hact="${i}">${esc(label)}</button>`;
  }

  // v1.46: musikkald uden HA's rå fejltekst. Gentagne tryk mens et kald kører ignoreres, og kendte fejl får en dansk besked.
  _mSvc(domain, service, data) {
    const key = domain + "." + service + ":" + (data && data.entity_id);
    this._mBusy = this._mBusy || new Set();
    if (this._mBusy.has(key)) return Promise.resolve();
    this._mBusy.add(key);
    if (!/^(volume_|shuffle_|repeat_)/.test(service)) this._mWatchOff(); // et nyt tryk gælder i stedet for et automatisk forsøg
    const done = () => setTimeout(() => this._mBusy.delete(key), 1500);
    return this._hass.connection
      .sendMessagePromise({ type: "call_service", domain, service, service_data: data || {} })
      .then(done, (e) => {
        done();
        console.warn("Familietavle:", domain + "." + service, e);
        this._toast(this._mErr(e));
      });
  }

  // v1.70.2: har en højttaler stået stille længe, melder den nogle gange ikke klar på det første tryk. Music Assistant
  // venter 10 sekunder, dropper så afspilningen uden fejl og går tilbage til "idle". Det ses på, at højttalerens egen
  // HEOS-entitet aldrig er begyndt at spille. Så prøves der én gang til af sig selv.
  _mWatch(lead, again) {
    this._mWatchOff();
    if (!lead.radio_entity) return;
    const t0 = Date.now();
    let started = false, idle = 0;
    this._mWatchT = setInterval(() => {
      const ms = Date.now() - t0;
      const st = this._st(lead.entity)?.state;
      const real = this._st(lead.radio_entity)?.state;
      if (real === "playing" || st === "paused" || ms > 25000) return this._mWatchOff();
      if (st === "playing") started = true;
      idle = started && ms > 8000 && st === "idle" ? idle + 1 : 0;
      if (idle < 2) return;
      this._mWatchOff();
      this._toast(again ? "Højttaleren svarede ikke. Prøver igen." : "Højttaleren svarer ikke. Prøv igen om lidt.");
      if (!again) return;
      again();
      this._mWatch(lead, null); // kun ét ekstra forsøg; svarer den stadig ikke, får man det at vide
    }, 500);
  }

  // v1.70.2: Music Assistant (fra 2.11) fylder selv køen med anden musik, når playlisten er slut. Det sker ikke, når køen
  // gentages, så en playliste fra tavlen begynder forfra i stedet.
  _mStay(lead) {
    if (this._st(lead.entity)?.attributes.repeat === "all") return;
    return this._hass.connection
      .sendMessagePromise({ type: "call_service", domain: "media_player", service: "repeat_set", service_data: { entity_id: lead.entity, repeat: "all" } })
      .catch((e) => console.warn("Familietavle: repeat_set", e));
  }

  // Hvilken playliste det nuværende nummer kommer fra. Hentes én gang pr. nummer via rest_command ma_koe.
  _mFrom(entity) {
    const st = this._st(entity);
    const uri = st && st.attributes.media_content_id;
    const svc = this._mQSvc("queue", "ma_koe");
    if (!uri || !svc) return null;
    const key = entity + "|" + uri;
    const c = this._mFromC;
    if (c && c.key === key && (c.name != null || Date.now() - c.at < 30000)) return c;
    const keep = c && c.key.startsWith(entity + "|") ? c.shown || c : null; // vis det forrige navn, mens det nye hentes
    const n = (this._mFromC = { key, at: Date.now(), name: null, shown: keep });
    const ask = (domain, service, service_data) => this._hass.connection.sendMessagePromise({ type: "call_service", domain, service, service_data, return_response: true });
    ask("music_assistant", "get_queue", { entity_id: entity })
      .then((q) => {
        const qq = q && q.response && q.response[entity];
        if (!qq || typeof qq.current_index !== "number") return null;
        return ask("rest_command", svc, { queue_id: qq.queue_id, offset: qq.current_index, limit: 1 });
      })
      .then((x) => {
        const it = x && x.response && Array.isArray(x.response.content) ? x.response.content[0] : null;
        if (!it || this._mFromC !== n) return;
        const o = it.origin && it.origin.container;
        n.auto = !!it.added_by_autoplay;
        n.name = o && o.media_type === "playlist" ? String(o.name || "").trim() : "";
        n.shown = null;
        if (this._page === "music" && !this._mDrag && !(keep && keep.name === n.name && !!keep.auto === n.auto)) this._render();
      })
      .catch((e) => console.warn("Familietavle: playlistens navn", e));
    return keep || n;
  }

  _mFromTxt(entity, shuf) {
    const f = this._mFrom(entity);
    if (f && f.auto) return "Playlisten er slut. Music Assistant vælger selv sange";
    if (f && f.name) return shuf ? `Blander ${f.name}` : `Spiller ${f.name} i rækkefølge`;
    return shuf ? "Blander sangene" : "Spiller i rækkefølge";
  }

  _mWatchOff() {
    this._mSeq = (this._mSeq || 0) + 1;
    clearInterval(this._mWatchT);
    this._mWatchT = null;
  }

  _mErr(e) {
    const msg = String((e && (e.message || e.error)) || e || "");
    if (/simultaneous streams/i.test(msg)) return "Spotify spiller allerede et andet sted (fx fra telefonen). Stop det først, og prøv igen.";
    if (/unsupported command/i.test(msg)) return "Højttaleren kan ikke det lige nu. Start en playliste først.";
    if (/invalid or could not be processed/i.test(msg)) return "Musikken kunne ikke startes. Prøv igen om lidt, eller vælg en anden playliste.";
    if (/unavailable|not available/i.test(msg)) return "Højttaleren er ikke tilgængelig lige nu.";
    return "Musikken kunne ikke startes.";
  }

  _toast(message) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message, duration: 6000 }, bubbles: true, composed: true }));
  }

  _svc(domain, service, data) {
    return this._hass.callService(domain, service, data || {}).catch((e) => console.warn("Familietavle:", domain + "." + service, e));
  }

  _runEntity(id) {
    const d = id.split(".")[0];
    if (d === "script") return this._svc("script", "turn_on", { entity_id: id });
    if (d === "button" || d === "input_button") return this._svc(d, "press", { entity_id: id });
    if (d === "scene") return this._svc("scene", "turn_on", { entity_id: id });
    return this._svc("homeassistant", "toggle", { entity_id: id });
  }

  _ago(d) {
    const min = Math.round((Date.now() - d.getTime()) / 60000);
    if (min < 1) return "lige nu";
    if (min < 60) return `for ${min} min siden`;
    const h = Math.round(min / 60);
    if (h < 24) return `for ${h} ${h === 1 ? "time" : "timer"} siden`;
    const days = Math.round(h / 24);
    return days === 1 ? "i går" : `for ${days} dage siden`;
  }

  _hTile({ icon, name, status, sub, on, off, actions, more }) {
    return `<div class="htile ${on ? "on" : ""} ${off ? "off" : ""}">
      <div class="hrow" ${more ? `data-more="${esc(more)}"` : ""}>
        <span class="hico"><ha-icon icon="${esc(icon)}"></ha-icon></span>
        <div class="htxt"><div class="hname">${esc(name)}</div><div class="hstat">${esc(status)}</div>${sub ? `<div class="hsub">${esc(sub)}</div>` : ""}</div>
      </div>
      ${actions ? `<div class="hacts">${actions}</div>` : ""}
    </div>`;
  }

  _tileWasher(t) {
    const phase = this._st(t.phase);
    const p = phase ? phase.state : "unavailable";
    const running = p && !["unavailable", "unknown"].includes(p.toLowerCase());
    const planned = this._st(t.planned)?.state === "on";
    const status = this._st(t.status);
    const left = parseInt(this._st(t.time_left)?.state, 10) || 0;
    const PH = { Wash: "Vasker", Rinse: "Skyller", Spin: "Centrifugerer", Drain: "Tømmer", Dry: "Tørrer", Steam: "Damper", Cooling: "Køler ned" };
    const base = { icon: t.icon || "mdi:washing-machine", name: t.name || "Vaskemaskine", more: t.phase };
    if (planned)
      return this._hTile({ ...base, icon: "mdi:washing-machine-alert", on: true, status: "Planlagt", sub: status ? status.state : "",
        actions: t.cancel_script ? this._act("Annullér", () => this._runEntity(t.cancel_script), t.cancel_confirm || "Annullér den planlagte vask?") : "" });
    if (running) {
      const end = new Date(Date.now() + left * 60000);
      return this._hTile({ ...base, on: true, status: PH[p] || p, sub: left ? `Færdig ca. ${hm(end)} · ${left} min tilbage` : "" });
    }
    const recent = status && Date.now() - new Date(status.last_changed).getTime() < 15 * 60000 && !/^(ingen|planlagt vask annulleret)/i.test(status.state);
    const prog = this._st(t.program)?.state;
    return this._hTile({ ...base, off: true, status: "Slukket / ikke i gang", sub: recent ? status.state : prog && !["unknown", "unavailable"].includes(prog) ? "Program: " + prog.replace(" Pr ", " · ").replace(/([a-zæøå])(\d)/g, "$1 $2").replace(/(\d)\s*min\b\.?/i, "$1 min.") : "",
      actions: t.plan_script ? this._act(t.plan_label || "Vask billigt", () => this._runEntity(t.plan_script), t.plan_confirm || "Start vasken, når strømmen er billigst?", "go") : "" });
  }

  _tileDishwasher(t) {
    const s = this._st(t.state)?.state || "unavailable";
    const MAP = { inactive: "Slukket", ready: "Klar", delayedstart: "Udskudt start", run: "Kører", pause: "Pause", actionrequired: "Kræver handling", finished: "Færdig", error: "Fejl", aborting: "Afbryder", unavailable: "Slukket / ikke forbundet", unknown: "Ukendt" };
    const status = this._st(t.status);
    const base = { icon: t.icon || "mdi:dishwasher", name: t.name || "Opvaskemaskine", more: t.state, status: MAP[s] || s };
    if (s === "delayedstart")
      return this._hTile({ ...base, icon: "mdi:dishwasher-alert", on: true, sub: status && !/^ingen/i.test(status.state) ? status.state : "Udskudt start er sat på maskinen",
        actions: t.cancel_button ? this._act("Annullér", () => this._runEntity(t.cancel_button), t.cancel_confirm || "Annullér den udskudte start på opvaskeren?") : "" });
    if (s === "run" || s === "finished") return this._hTile({ ...base, on: true });
    const recent = status && Date.now() - new Date(status.last_changed).getTime() < 15 * 60000 && !/^ingen/i.test(status.state);
    const canPlan = s === "ready" || s === "inactive";
    return this._hTile({ ...base, off: s === "unavailable" || s === "inactive", sub: recent ? status.state : canPlan ? t.plan_hint || "" : s === "unavailable" ? "Tænd maskinen for at planlægge" : "",
      actions: t.plan_script && canPlan ? this._act(t.plan_label || "Opvask billigt", () => this._runEntity(t.plan_script), t.plan_confirm || "Start opvasken, når strømmen er billigst?", "go") : "" });
  }

  _tileEntity(t) {
    const id = t.entity;
    const st = this._st(id);
    const d = id.split(".")[0];
    const name = t.name || st?.attributes?.friendly_name || id;
    if (!st) return this._hTile({ icon: t.icon || "mdi:help-circle-outline", name, status: "Findes ikke", off: true });
    const s = st.state;
    const unav = s === "unavailable" || s === "unknown";
    const bat = st.attributes.battery_level ?? (t.battery ? this._st(t.battery)?.state : undefined);
    const batTxt = bat !== undefined && bat !== null && bat !== "unavailable" ? ` · ${Math.round(bat)} %` : "";
    // v1.50: lys med lysstyrke får en skyder under tænd/sluk.
    const modes = st.attributes.supported_color_modes || [];
    if (d === "light" && t.brightness !== false && modes.some((x) => x !== "onoff")) {
      const on = s === "on";
      const pct = on ? Math.max(1, Math.round(((st.attributes.brightness || 0) / 255) * 100)) : 0;
      const i = this._hActions.push({ run: () => this._svc("light", "toggle", { entity_id: id }), confirm: t.confirm }) - 1;
      return `<div class="htile lighttile ${on ? "on" : ""} ${unav ? "off" : ""}">
        <button class="hrow ltog" data-hact="${i}" ${unav ? "disabled" : ""} aria-pressed="${on}">
          <span class="hico"><ha-icon icon="${esc(t.icon || (on ? "mdi:lightbulb-on" : "mdi:lightbulb-outline"))}"></ha-icon></span>
          <div class="htxt"><div class="hname">${esc(name)}</div><div class="hstat">${unav ? "Ikke tilgængelig" : on ? `Tændt · ${pct} %` : "Slukket"}</div></div>
          <span class="sw ${on ? "on" : ""}"></span>
        </button>
        <div class="volrow lrow">
          <ha-icon icon="mdi:brightness-6"></ha-icon>
          <input type="range" min="1" max="100" step="1" value="${pct || 1}" data-hbright="${esc(id)}" aria-label="Lysstyrke ${esc(name)}" ${unav ? "disabled" : ""} style="--v:${pct}%">
          <span class="volnum">${pct}</span>
        </div>${this._lightExtras(t, st, unav)}
      </div>`;
    }
    if (["switch", "light", "input_boolean", "fan"].includes(d)) {
      const on = s === "on";
      const i = this._hActions.push({ run: () => this._svc("homeassistant", "toggle", { entity_id: id }), confirm: t.confirm }) - 1;
      return `<button class="htile toggle ${on ? "on" : ""} ${unav ? "off" : ""}" data-hact="${i}" ${unav ? "disabled" : ""}>
        <div class="hrow"><span class="hico"><ha-icon icon="${esc(t.icon || (d === "light" ? (on ? "mdi:lightbulb-on" : "mdi:lightbulb-outline") : on ? "mdi:toggle-switch" : "mdi:toggle-switch-off-outline"))}"></ha-icon></span>
        <div class="htxt"><div class="hname">${esc(name)}</div><div class="hstat">${unav ? "Ikke tilgængelig" : on ? "Tændt" : "Slukket"}</div></div>
        <span class="sw ${on ? "on" : ""}"></span></div></button>`;
    }
    if (d === "vacuum") {
      const MAP = { cleaning: "Støvsuger", docked: "I dock", returning: "Kører hjem", idle: "Klar", paused: "Pause", error: "Fejl", unavailable: "Ikke tilgængelig" };
      const busy = s === "cleaning";
      const acts = unav ? "" : [
        busy ? this._act("Pause", () => this._svc("vacuum", "pause", { entity_id: id })) : this._act("Start", () => this._svc("vacuum", "start", { entity_id: id }), t.confirm || `Start ${name.toLowerCase()}?`, "go"),
        !busy && t.rooms !== false && id.startsWith("vacuum.roborock") && id !== this._rmCfg()?.vacuum ? this._act("Rum", () => this._rbOpen(id, name)) : "",
        id === this._rmCfg()?.vacuum ? this._act("Kort", () => this._openPage("robot")) : "",
        s !== "docked" ? this._act("Hjem", () => this._svc("vacuum", "return_to_base", { entity_id: id })) : "",
        this._act("Find", () => this._svc("vacuum", "locate", { entity_id: id })),
      ].join("");
      return this._hTile({ icon: t.icon || "mdi:robot-vacuum", name, status: (MAP[s] || s) + batTxt, on: busy || s === "returning", off: unav, more: id, actions: acts });
    }
    if (d === "lawn_mower") {
      const MAP = { mowing: "Slår græs", docked: "I dock", returning: "Kører hjem", paused: "Pause", error: "Fejl", unavailable: "Ikke tilgængelig" };
      const busy = s === "mowing";
      const acts = unav ? "" : [
        busy ? this._act("Pause", () => this._svc("lawn_mower", "pause", { entity_id: id })) : this._act("Start", () => this._svc("lawn_mower", "start_mowing", { entity_id: id }), t.confirm || `Start ${name.toLowerCase()}?`, "go"),
        s !== "docked" ? this._act("Dock", () => this._svc("lawn_mower", "dock", { entity_id: id })) : "",
      ].join("");
      return this._hTile({ icon: t.icon || "mdi:robot-mower", name, status: (MAP[s] || s) + batTxt, sub: unav ? t.unavailable_text || "Ingen forbindelse (fx vinterpause)" : "", on: busy, off: unav, more: id, actions: acts });
    }
    if (st.attributes.device_class === "timestamp" && !unav) {
      const dt = new Date(s);
      return this._hTile({ icon: t.icon || "mdi:clock-outline", name, status: cap(this._ago(dt)), sub: `${DAY_LONG[dt.getDay()]} ${dt.getDate()}. ${MONTH_SHORT[dt.getMonth()]} kl. ${hm(dt)}`, more: id });
    }
    if (["script", "scene", "button", "input_button"].includes(d))
      return this._hTile({ icon: t.icon || "mdi:play-circle-outline", name, status: t.text || "", more: id, actions: this._act(t.label || "Kør", () => this._runEntity(id), t.confirm, "go") });
    const unit = st.attributes.unit_of_measurement ? " " + st.attributes.unit_of_measurement : "";
    return this._hTile({ icon: t.icon || st.attributes.icon || "mdi:information-outline", name, status: unav ? "Ikke tilgængelig" : s + unit, off: unav, more: id });
  }

  // v1.49: Roborock – vælg rum og antal gennemløb. Rummene hentes fra roborock.get_maps (kortet, der er valgt i robotten).
  async _rbOpen(id, name, page) {
    const obj0 = id.split(".")[1];
    const modeSel = Object.values(this._hass.states).find((x) => x.entity_id.startsWith(`select.${obj0}_`) && (x.attributes.options || []).includes("vac_and_mop"));
    this._rb = { id, name, page: !!page, sel: [], passes: 1, rooms: null, modeEnt: modeSel ? modeSel.entity_id : null, mode: modeSel && ["vacuum", "vac_and_mop", "mop"].includes(modeSel.state) ? modeSel.state : "vac_and_mop" };
    if (!page) this._render();
    try {
      const r = await this._hass.connection.sendMessagePromise({ type: "call_service", domain: "roborock", service: "get_maps", target: { entity_id: id }, return_response: true });
      const maps = ((r && r.response && r.response[id]) || {}).maps || [];
      const obj = id.split(".")[1];
      const selMap = Object.values(this._hass.states).find((x) => x.entity_id.startsWith(`select.${obj}_`) && (x.attributes.options || []).some((o) => maps.some((mm) => mm.name === o)));
      const map = maps.find((mm) => selMap && mm.name === selMap.state && Object.keys(mm.rooms || {}).length) || maps.find((mm) => Object.keys(mm.rooms || {}).length);
      if (this._rb && this._rb.id === id) {
        this._rb.map = map ? map.name : "";
        this._rb.rooms = map ? Object.entries(map.rooms).map(([k, v]) => ({ id: Number(k), name: v })).sort((a, b) => a.name.localeCompare(b.name, "da")) : [];
        this._render();
      }
    } catch (e) {
      console.warn("Familietavle: roborock.get_maps", e);
      if (this._rb) { this._rb.rooms = []; this._rb.err = true; this._render(); }
    }
  }

  _renderRb() {
    const r = this._rb;
    const n = r.sel.length;
    const body = r.rooms == null
      ? `<div class="empty">Henter rum …</div>`
      : !r.rooms.length
      ? `<div class="empty">${r.err ? "Rummene kunne ikke hentes fra robotten." : "Ingen rum fundet på kortet. Opdel kortet i Roborock-appen."}</div>`
      : `<div class="rbrooms">${r.rooms.map((x) => `<button class="rbroom ${r.sel.includes(x.id) ? "on" : ""}" data-rbroom="${x.id}" aria-pressed="${r.sel.includes(x.id)}">${r.sel.includes(x.id) ? '<ha-icon icon="mdi:check"></ha-icon>' : ""}${esc(x.name)}</button>`).join("")}</div>
         <div class="rbpass"><span>Gennemløb</span>${[1, 2, 3].map((k) => `<button class="rbp ${r.passes === k ? "on" : ""}" data-rbpass="${k}">${k}×</button>`).join("")}</div>
         ${r.modeEnt ? `<div class="rbpass rbmode"><span>Gulvvask</span>${[["vacuum", "Uden"], ["vac_and_mop", "Med"], ["mop", "Kun vask"]].map(([k, l]) => `<button class="rbp ${r.mode === k ? "on" : ""}" data-rbmode="${k}">${l}</button>`).join("")}</div>` : ""}`;
    return `<div class="overlay" data-rbclose><div class="modal rbmodal" role="dialog" aria-modal="true">
      <div class="chead"><h2>${esc(r.name)}: vælg rum</h2>${r.map ? `<span class="sub">Kort: ${esc(r.map)}</span>` : ""}</div>
      ${body}
      <div class="cbtns"><button class="hbtn" data-rbcancel>Annullér</button><button class="hbtn go" data-rbgo ${n ? "" : "disabled"}>${n ? `Start ${n} rum${r.passes > 1 ? ` · ${r.passes}×` : ""}` : "Vælg mindst ét rum"}</button></div>
    </div></div>`;
  }

  _rbStart() {
    const r = this._rb;
    if (!r || !r.sel.length) return;
    const modeTxt = r.modeEnt ? { vacuum: ", uden gulvvask", vac_and_mop: ", med gulvvask", mop: ", kun gulvvask" }[r.mode] : "";
    const run = async () => {
      if (r.modeEnt && this._st(r.modeEnt)?.state !== r.mode && !(await this._rbMode(r)))
        return this._toast(`${r.name} skiftede ikke gulvvask-indstilling. Rengøringen er ikke startet.`);
      // Roborocks egen kommando: app_segment_clean med rum-id'er og antal gennemløb (repeat).
      try {
        await this._hass.callService("vacuum", "send_command", { entity_id: r.id, command: "app_segment_clean", params: [{ segments: r.sel, repeat: r.passes }] });
      } catch (e) {
        console.warn("Familietavle: app_segment_clean", e);
        if (!(await this._rbWait(() => this._st(r.id)?.state === "cleaning"))) return this._toast("Rumrengøringen kunne ikke startes.");
      }
      this._toast(`${r.name} starter: ${r.sel.length} rum, ${r.passes}×${modeTxt}.`);
    };
    run();
    this._rb = null;
    this._render();
  }

  // v1.69: robotten kan melde fejl, selv om den skifter indstilling få sekunder efter. Derfor aflæses den, før der
  // prøves én gang til. Svarer den stadig forkert, startes der ikke (så den aldrig vasker gulv ved en fejl).
  async _rbMode(r) {
    for (let i = 0; i < 2; i++) {
      try {
        await this._hass.callService("select", "select_option", { entity_id: r.modeEnt, option: r.mode });
        return true;
      } catch (e) {
        console.warn("Familietavle: rengøringstilstand", e);
        if (await this._rbWait(() => this._st(r.modeEnt)?.state === r.mode)) return true;
      }
    }
    return false;
  }

  async _rbWait(ok) {
    for (let i = 0; i < 20 && !ok(); i++) await new Promise((res) => setTimeout(res, 500));
    return ok();
  }

  _renderHouse() {
    this._hActions = [];
    const h = this._config.house;
    if (!h || !(h.sections || []).length) return `<div class="card"><div class="empty">Ingen Hjemmet-side sat op endnu (house: i dashboardets YAML).</div></div>`;
    return (this._rb && !this._rb.page ? this._renderRb() : "") + h.sections
      .map((sec) => `<section class="hsec card" style="--hc:${Math.max(1, (sec.tiles || []).length)}">
        <div class="chead"><h2>${esc(sec.title || "")}</h2></div>
        <div class="hgrid">${this._hOrder(sec.tiles || []).map((t) => (t.type === "washer" ? this._tileWasher(t) : t.type === "dishwasher" ? this._tileDishwasher(t) : this._tileEntity(t))).join("")}</div>
      </section>`)
      .join("");
  }

  /* --- v1.86: robotkort --- */
  _rmCfg() {
    const c = this._config && this._config.robot_map;
    return c && c.vacuum && c.plan && c.plan.size && (c.plan.rooms || []).length ? c : null;
  }

  _rmEntities() {
    const c = this._rmCfg();
    return c && this._page === "robot" ? [c.vacuum, c.image, c.map_select, c.room, c.battery, c.area, c.time, c.last, this._rb?.modeEnt, ...(c.wear || []).map((w) => w.entity)].filter(Boolean) : [];
  }

  // Robotten kan stå med et andet korts rumnumre (fx 1. sal). Så må der hverken vises rute eller startes rum herfra.
  _rmOther() {
    const c = this._rmCfg(), s = c.map && this._st(c.map_select)?.state;
    return s && !/^(unknown|unavailable)$/.test(s) && s !== c.map ? s : "";
  }

  _rmState() {
    const c = this._rmCfg(), v = (id) => { const s = this._st(id)?.state; return s === undefined || /^(unknown|unavailable)$/.test(s) ? null : s; };
    const s = v(c.vacuum), room = this._rmOther() ? null : v(c.room), out = s && s !== "docked";
    const T = { cleaning: "Gør rent", returning: "Kører hjem", idle: "Holder stille", paused: "Pause", error: "Fejl", docked: "I dock" };
    return { s, out, room, busy: s === "cleaning", text: s ? T[s] || s : "Ingen forbindelse", bat: v(c.battery) ?? this._st(c.vacuum)?.attributes.battery_level ?? null, area: v(c.area), time: v(c.time), last: v(c.last) };
  }

  _renderRobot() {
    this._hActions = [];
    const c = this._rmCfg(), d = this._rmState(), id = c.vacuum, other = this._rmOther();
    const dur = (m) => (m >= 60 ? `${Math.floor(m / 60)} t ${Math.round(m % 60)} min` : `${Math.round(m)} min`);
    const tal = d.area != null ? `${String(Math.round(Number(d.area) * 10) / 10).replace(".", ",")} m²${d.time != null ? ` på ${dur(Number(d.time))}` : ""}` : "";
    const L = d.last && !isNaN(new Date(d.last)) ? new Date(d.last) : null, days = L ? Math.round((startOfDay(new Date()) - startOfDay(L)) / 864e5) : 0;
    const when = L ? `${days === 0 ? "i dag" : days === 1 ? "i går" : `${DAY_LONG[L.getDay()]} ${L.getDate()}. ${MONTH_SHORT[L.getMonth()]}`} kl. ${hm(L)}` : "";
    const acts = d.s ? [
      d.busy ? this._act("Pause", () => this._svc("vacuum", "pause", { entity_id: id })) : d.s === "paused" ? this._act("Fortsæt", () => this._svc("vacuum", "start", { entity_id: id }), null, "go") : this._act("Støvsug alt", () => this._svc("vacuum", "start", { entity_id: id }), c.confirm || (other ? `Start hele kortet "${other}"?` : "Støvsug alle rum?")),
      d.out ? this._act("Kør hjem", () => this._svc("vacuum", "return_to_base", { entity_id: id })) : "",
      this._act("Find", () => this._svc("vacuum", "locate", { entity_id: id })),
    ].join("") : "";
    const worn = (c.wear || []).filter((w) => { const s = parseFloat(this._st(w.entity)?.state); return s <= 0; });
    const r = this._rb && this._rb.page ? this._rb : null, n = r ? r.sel.length : 0;
    const picked = r ? c.plan.rooms.filter((x) => r.sel.includes(this._rmId(x))).map((x) => x.label || x.name) : [];
    const pick = other
      ? `<div class="empty">Robotten bruger lige nu kortet "${esc(other)}". Skift til "${esc(c.map)}" i Roborock-appen for at vælge rum her.</div>`
      : r && r.err ? `<div class="empty">Rummene kunne ikke hentes fra robotten.</div>`
      : !r || r.rooms == null ? `<div class="empty">Henter rum …</div>`
      : `<div class="rmpicked ${n ? "" : "none"}">${n ? esc(picked.join(", ")) : "Tryk på rummene på plantegningen."}</div>
        <div class="rbpass"><span>Gange</span>${[1, 2, 3].map((k) => `<button class="rbp ${r.passes === k ? "on" : ""}" data-rmpass="${k}" aria-pressed="${r.passes === k}">${k}×</button>`).join("")}</div>
        ${r.modeEnt ? `<div class="rbpass rbmode"><span>Gulvvask</span>${[["vacuum", "Uden"], ["vac_and_mop", "Med"], ["mop", "Kun vask"]].map(([k, l]) => `<button class="rbp ${r.mode === k ? "on" : ""}" data-rmmode="${k}" aria-pressed="${r.mode === k}">${l}</button>`).join("")}</div>` : ""}
        <div class="cbtns">${n ? `<button class="hbtn" data-rmclear>Ryd</button>` : ""}<button class="hbtn go" data-rmgo ${n && !d.busy ? "" : "disabled"}>${d.busy ? "Robotten kører" : n ? `Start ${n} rum` : "Vælg rum"}</button></div>`;
    return `<section class="card rmscene"><div class="rmslot" data-rmslot></div><div class="rmnote" data-rmnote></div></section>
      <aside class="rmside">
        <div class="card"><div class="chead"><h2>Status</h2>${d.bat != null ? `<span class="sub">${Math.round(d.bat)} %</span>` : ""}</div>
          <div class="rmstat ${d.s === "error" ? "bad" : ""}">${esc(d.text)}${d.out && d.room ? ` · ${esc(this._rmLabel(d.room))}` : ""}</div>
          ${tal ? `<div class="rmsub">${d.busy || d.s === "paused" ? "Indtil nu" : "Seneste tur"}: ${tal}${!d.out && when ? `, ${when}` : ""}</div>` : ""}
          ${worn.map((w) => `<div class="rmwear"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${esc(w.name)} skal skiftes</div>`).join("")}
          ${acts ? `<div class="hacts">${acts}</div>` : ""}</div>
        <div class="card"><div class="chead"><h2>Vælg rum</h2></div>${pick}</div>
      </aside>`;
  }

  // robottens eget nummer på rummet, som det er lige nu (navnene skal være ens i Roborock-appen og plantegningen)
  _rmId(x) {
    return this._rb?.rooms?.find((y) => y.name === x.name)?.id;
  }

  _rmLabel(room) {
    const r = this._rmCfg().plan.rooms.find((x) => x.name === room);
    return (r && r.label) || room;
  }

  _rmBind() {
    const root = this.shadowRoot, c = this._rmCfg();
    if (!this._rb || !this._rb.page) this._rbOpen(c.vacuum, c.title || "Støvsuger", true);
    if (!this._rm || this._rm.plan !== c.plan) {
      const el = document.createElement("div");
      el.className = "rmplan";
      el.innerHTML = rmPlanSvg(c.plan, this._fon());
      const m = (this._rm = { el, plan: c.plan, key: "", map: null });
      const tog = (e) => {
        const p = e.target.closest("[data-rmroom]"), r = this._rb;
        if (!p || !r || !r.page || !r.rooms || !r.rooms.length || this._rmOther()) return;
        const x = m.plan.rooms[Number(p.getAttribute("data-rmroom"))], id = this._rmId(x);
        if (id == null) return this._toast(`Robotten kender ikke rummet ${x.label || x.name}.`);
        r.sel = r.sel.includes(id) ? r.sel.filter((k) => k !== id) : [...r.sel, id];
        this._armReturn();
        this._render();
      };
      el.addEventListener("click", tog);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tog(e); } });
    }
    // Brede skærme: et højt hus lægges ned (venstre om), så plantegningen fylder skærmen. Navnene står stadig opret.
    const { el, plan } = this._rm, turn = plan.size[1] > plan.size[0] && innerWidth > 900 && innerWidth > innerHeight * 1.2;
    el.classList.toggle("turn", turn);
    el.style.setProperty("--ar", turn ? plan.size[1] / plan.size[0] : plan.size[0] / plan.size[1]);
    el.querySelectorAll("[data-rmname]").forEach((t) => (turn ? t.setAttribute("transform", `rotate(90 ${t.getAttribute("x")} ${t.getAttribute("y")})`) : t.removeAttribute("transform")));
    root.querySelector("[data-rmslot]").appendChild(el);
    const on = (sel, fn) => root.querySelectorAll(sel).forEach((b) => b.addEventListener("click", () => { fn(b); this._render(); }));
    on("[data-rmpass]", (b) => (this._rb.passes = Number(b.getAttribute("data-rmpass"))));
    on("[data-rmmode]", (b) => (this._rb.mode = b.getAttribute("data-rmmode")));
    on("[data-rmclear]", () => (this._rb.sel = []));
    const go = root.querySelector("[data-rmgo]");
    if (go) go.addEventListener("click", () => this._rbStart());
    this._rmSync();
  }

  _rmSync() {
    const m = this._rm, c = this._rmCfg(), d = this._rmState(), other = this._rmOther(), sel = (this._rb && this._rb.page && this._rb.sel) || [];
    m.el.querySelectorAll("[data-rmroom]").forEach((p, i) => {
      const x = m.plan.rooms[i], on = sel.includes(this._rmId(x));
      p.setAttribute("aria-pressed", on);
      p.classList.toggle("on", on);
      p.classList.toggle("now", !!d.out && d.room === x.name);
      m.el.querySelector(`[data-rmname="${i}"]`).classList.toggle("on", on);
    });
    const img = this._st(c.image), pic = img && img.state !== "unavailable" && img.attributes.entity_picture, key = pic ? img.state + "|" + pic : "";
    if (key && key !== m.key) { m.key = key; this._rmLoad(m, pic); }
    const dark = this._dark();
    if (c.picture && m.file !== c.picture) this._rmPhoto(m, c.picture);
    const map = other ? null : m.map, out = !!d.out;
    if (m.drawn !== map || m.dark !== dark || m.out !== out || m.shown !== m.photo) this._rmDraw(m, map, dark, out);
    // robotten: fra kortet, når det kan læses, ellers midt i det rum, den melder
    const bot = m.el.querySelector(".rmbot"), f = m.map && m.map.fit;
    let p = null;
    if (!other && d.s === "docked" && m.plan.dock) p = [m.plan.dock[0], m.plan.dock[1], m.plan.dock[2] || 0];
    else if (!other && d.s && f && m.map.robot) { const b = m.map.robot, x = b.x * RM_M, y = b.y * RM_M; p = [f.c * x - f.s * y + f.tx, f.s * x + f.c * y + f.ty, b.a == null ? 0 : ((b.a + f.a) * 180) / Math.PI]; }
    else if (!other && d.out && d.room) { const r = m.plan.rooms.find((x) => x.name === d.room); if (r) p = [r.at[0], r.at[1] + 0.45, 0]; }
    if (p) bot.removeAttribute("hidden"); else bot.setAttribute("hidden", "");
    if (p) bot.style.transform = `translate(${p[0].toFixed(3)}px, ${p[1].toFixed(3)}px) rotate(${p[2].toFixed(1)}deg)`;
    bot.classList.toggle("run", d.busy);
    const note = this.shadowRoot.querySelector("[data-rmnote]");
    if (note) note.textContent = other ? `Robotten bruger kortet "${other}", så ruten vises ikke.` : m.bad ? "Robottens kort kunne ikke lægges på plantegningen. Kun rummet vises." : m.map && m.map.path.length ? (d.out ? "Ruten opdateres ca. hvert halve minut." : "Ruten er fra seneste tur.") : "";
  }

  async _rmLoad(m, pic) {
    const key = m.key;
    try {
      const im = new Image();
      im.src = this._hass.hassUrl ? this._hass.hassUrl(pic) : pic;
      await im.decode();
      if (this._rm !== m || m.key !== key) return;
      const cv = document.createElement("canvas");
      cv.width = im.naturalWidth; cv.height = im.naturalHeight;
      const g = cv.getContext("2d", { willReadFrequently: true });
      g.drawImage(im, 0, 0);
      const map = rmRead(g.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, m.plan.rooms);
      map.fit = rmFit(map.cells, m.plan);
      m.bad = !map.fit || map.fit.q < 0.6;
      m.map = m.bad ? null : map;
    } catch (e) {
      console.warn("Familietavle: robotkort", e);
      if (this._rm !== m || m.key !== key) return;
      m.bad = true;
      m.map = null;
    }
    if (this._page === "robot" && m.el.isConnected) this._rmSync();
  }

  // Valgfrit billede af etagen set lige oppefra, lagt i Medier. Øverste halvdel er hele etagen, nederste halvdel kun møblerne.
  async _rmPhoto(m, file) {
    m.file = file;
    try {
      const url = file.startsWith("media-source:") ? (await this._hass.callWS({ type: "media_source/resolve_media", media_content_id: file })).url : file, im = new Image();
      im.src = this._hass.hassUrl ? this._hass.hassUrl(url) : url;
      await im.decode();
      if (this._rm !== m || m.file !== file) return;
      m.photo = im;
      m.el.classList.add("photo");
    } catch (e) {
      console.warn("Familietavle: billedet af plantegningen", e); // den tegnede plantegning bliver stående
    }
    if (this._page === "robot" && m.el.isConnected) this._rmSync();
  }

  // Lagene nedefra: gulvet, det rengjorte (ca. 30 cm bredt), ruten og til sidst møblerne, så robotten kører under bord og sofa.
  _rmDraw(m, map, dark, out) {
    const cv = m.el.querySelector("canvas"), g = cv.getContext("2d"), K = RM_K, w = cv.width, h = cv.height;
    const layer = (fn, z = 1) => { const l = document.createElement("canvas"); l.width = Math.ceil(w * z); l.height = Math.ceil(h * z); fn(l.getContext("2d")); return l; };
    const photo = (top) => layer((q) => {
      const im = m.photo, H = im.naturalHeight / 2;
      q.drawImage(im, 0, top ? 0 : H, im.naturalWidth, H, 0, 0, w, h);
      if (dark) { q.globalCompositeOperation = "source-atop"; q.fillStyle = "rgba(13,20,34,.56)"; q.fillRect(0, 0, w, h); }
    });
    g.clearRect(0, 0, w, h);
    if (m.photo && (!m.base || m.base.photo !== m.photo || m.base.dark !== dark)) m.base = { photo: m.photo, dark, all: photo(true), top: photo(false) }; // pakkes kun ud én gang
    if (m.photo) g.drawImage(m.base.all, 0, 0);
    if (map) {
      const { path, fit: f } = map, col = dark ? "#8fc4ff" : "#1f68c4";
      const at = (px, py) => { const x = (px + 0.5) * RM_M, y = (py + 0.5) * RM_M; return [(f.c * x - f.s * y + f.tx) * K, (f.s * x + f.c * y + f.ty) * K]; };
      const streg = (q, width) => {
        q.strokeStyle = col; q.lineWidth = width * K; q.lineCap = q.lineJoin = "round";
        for (const l of path) { q.beginPath(); for (const [x, y] of l) q.lineTo(...at(x, y)); q.stroke(); }
      };
      const swept = layer((q) => { q.scale(0.25, 0.25); streg(q, 0.3); }, 0.25), line = layer((q) => {
        streg(q, 0.017);
        if (!m.photo || dark) return; // på billedets mørke klinker skal stregen være lys for at kunne ses
        q.globalCompositeOperation = "source-atop"; q.fillStyle = "#8fc4ff";
        for (const [x0, y0, x1, y1] of m.plan.wet || []) q.fillRect(x0 * K, y0 * K, (x1 - x0) * K, (y1 - y0) * K);
      });
      g.save();
      g.beginPath();
      for (const r of m.plan.rooms) { r.poly.forEach(([x, y], i) => (i ? g.lineTo(x * K, y * K) : g.moveTo(x * K, y * K))); g.closePath(); }
      for (const [x, y, rr, a] of m.plan.doors || []) { const e = (a * Math.PI) / 180, X = x + rr * Math.cos(e), Y = y + rr * Math.sin(e), t = 0.12 * K; g.rect(Math.min(x, X) * K - t, Math.min(y, Y) * K - t, Math.abs(X - x) * K + 2 * t, Math.abs(Y - y) * K + 2 * t); }
      g.clip();
      g.globalAlpha = dark ? 0.2 : 0.18;
      g.drawImage(swept, 0, 0, swept.width * 4, swept.height * 4); // kun flade, så en kvart opløsning er nok
      g.globalAlpha = (dark ? 0.8 : 0.75) * (out ? 1 : 0.7); // seneste tur er svagere end den, der er i gang
      g.drawImage(line, 0, 0);
      g.restore();
    }
    if (m.photo) g.drawImage(m.base.top, 0, 0);
    Object.assign(m, { drawn: map, shown: m.photo, dark, out });
  }

  // v1.49: robotstøvsugerens felter står side om side; plæneklipperen (lawn_mower) placeres til sidst, dvs. til højre.
  _hOrder(tiles) {
    const last = (t) => (t.entity && t.entity.startsWith("lawn_mower.") ? 1 : 0);
    return tiles.map((t, i) => [t, i]).sort((a, b) => last(a[0]) - last(b[0]) || a[1] - b[1]).map((x) => x[0]);
  }

  // v1.51: Kelvin-skyder (color_temp) og farveknapper (hs/rgb/xy) under lysstyrken.
  _lightExtras(t, st, unav) {
    const id = t.entity;
    const a = st.attributes;
    const modes = a.supported_color_modes || [];
    let out = "";
    if (t.kelvin !== false && modes.includes("color_temp")) {
      const lo = a.min_color_temp_kelvin || 2700, hi = a.max_color_temp_kelvin || 6500;
      // v1.52: kelvin_reverse: true for lamper, hvis profil har varm/kold byttet om (skalaen vendes kun på tavlen).
      const rev = !!t.kelvin_reverse;
      const raw = a.color_mode === "color_temp" && a.color_temp_kelvin ? a.color_temp_kelvin : null;
      const cur = raw && rev ? lo + hi - raw : raw;
      const v = cur || Math.round((lo + hi) / 2);
      const pos = Math.round(((v - lo) / (hi - lo)) * 100);
      out += `<div class="volrow lrow krow ${cur ? "" : "nok"}">
          <ha-icon icon="mdi:thermometer"></ha-icon>
          <input type="range" min="${lo}" max="${hi}" step="100" value="${v}" data-hkelvin="${esc(id)}" ${rev ? "data-rev" : ""} aria-label="Farvetemperatur ${esc(t.name || a.friendly_name || id)}" ${unav ? "disabled" : ""} style="--v:${pos}%">
          <span class="volnum knum">${cur ? cur + " K" : "–"}</span>
        </div>`;
    }
    if (t.colors !== false && modes.some((m) => ["hs", "rgb", "rgbw", "rgbww", "xy"].includes(m))) {
      const cols = [["Rød", 0, 100], ["Orange", 28, 100], ["Gul", 50, 100], ["Grøn", 120, 100], ["Turkis", 175, 100], ["Blå", 225, 100], ["Lilla", 275, 100], ["Pink", 325, 80]];
      const hs = a.color_mode === "hs" || a.color_mode === "xy" || a.color_mode === "rgb" ? a.hs_color : null;
      const near = (h) => hs && Math.min(Math.abs(hs[0] - h), 360 - Math.abs(hs[0] - h)) < 12 && hs[1] > 50;
      out += `<div class="lcols">${cols.map(([n, h, sat]) => `<button class="lcol ${near(h) ? "on" : ""}" data-hcolor="${esc(id)}" data-h="${h}" data-s="${sat}" title="${n}" aria-label="${n}" style="--c:hsl(${h} ${sat}% 50%)" ${unav ? "disabled" : ""}></button>`).join("")}</div>`;
    }
    return out;
  }

  _bindHouse() {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-hkelvin]").forEach((r) => {
      const num = r.parentElement.querySelector(".volnum");
      const lo = Number(r.min), hi = Number(r.max);
      r.addEventListener("pointerdown", () => (this._mDrag = true));
      r.addEventListener("pointercancel", () => (this._mDrag = false));
      r.addEventListener("input", () => { num.textContent = r.value + " K"; r.style.setProperty("--v", Math.round(((r.value - lo) / (hi - lo)) * 100) + "%"); });
      r.addEventListener("change", () => {
        this._mDrag = false;
        const v = Number(r.value);
        this._svc("light", "turn_on", { entity_id: r.getAttribute("data-hkelvin"), color_temp_kelvin: r.hasAttribute("data-rev") ? lo + hi - v : v });
      });
    });
    root.querySelectorAll("[data-hcolor]").forEach((b) =>
      b.addEventListener("click", () => this._svc("light", "turn_on", { entity_id: b.getAttribute("data-hcolor"), hs_color: [Number(b.getAttribute("data-h")), Number(b.getAttribute("data-s"))] }))
    );
    root.querySelectorAll("[data-hbright]").forEach((r) => {
      const num = r.parentElement.querySelector(".volnum");
      r.addEventListener("pointerdown", () => (this._mDrag = true));
      r.addEventListener("pointercancel", () => (this._mDrag = false));
      r.addEventListener("input", () => { num.textContent = r.value; r.style.setProperty("--v", r.value + "%"); });
      r.addEventListener("change", () => {
        this._mDrag = false;
        this._svc("light", "turn_on", { entity_id: r.getAttribute("data-hbright"), brightness_pct: Number(r.value) });
      });
    });
    const rb = root.querySelector("[data-rbclose]");
    if (rb) {
      const close = () => { this._rb = null; this._render(); };
      rb.addEventListener("click", (e) => e.target === rb && close());
      rb.querySelector("[data-rbcancel]").addEventListener("click", close);
      const go = rb.querySelector("[data-rbgo]");
      if (go) go.addEventListener("click", () => this._rbStart());
      rb.querySelectorAll("[data-rbroom]").forEach((b) =>
        b.addEventListener("click", () => {
          const k = Number(b.getAttribute("data-rbroom"));
          this._rb.sel = this._rb.sel.includes(k) ? this._rb.sel.filter((x) => x !== k) : [...this._rb.sel, k];
          this._render();
        })
      );
      rb.querySelectorAll("[data-rbpass]").forEach((b) => b.addEventListener("click", () => { this._rb.passes = Number(b.getAttribute("data-rbpass")); this._render(); }));
      rb.querySelectorAll("[data-rbmode]").forEach((b) => b.addEventListener("click", () => { this._rb.mode = b.getAttribute("data-rbmode"); this._render(); }));
    }
    root.querySelectorAll("[data-hact]").forEach((b) =>
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const a = this._hActions[Number(b.getAttribute("data-hact"))];
        if (!a) return;
        if (a.confirm) {
          this._confirm = a;
          this._render();
        } else a.run();
      })
    );
    root.querySelectorAll("[data-more]").forEach((b) =>
      b.addEventListener("click", () => {
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: b.getAttribute("data-more") }, bubbles: true, composed: true }));
      })
    );
  }

  _renderConfirm() {
    const c = this._confirm;
    if (c.pin && this._config.adult_pin) {
      const n = (c.typed || "").length;
      const len = String(this._config.adult_pin).length;
      const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];
      return `<div class="overlay" data-cfx><div class="modal cmodal pinmodal">
        <div class="ctext">${esc(c.confirm)}</div>
        <div class="pinlbl">${c.bad ? "Forkert kode – prøv igen" : "Voksen-kode"}</div>
        <div class="pindots ${c.bad ? "bad" : ""}">${Array.from({ length: len }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</div>
        <div class="pinpad">${keys.map((k) => (k ? `<button data-pin="${k}">${k}</button>` : `<span></span>`)).join("")}</div>
        <div class="addbtns"><button class="soft big" data-cfno>Annullér</button></div>
      </div></div>`;
    }
    return `<div class="overlay" data-cfx><div class="modal cmodal">
      <div class="ctext">${esc(this._confirm.confirm)}</div>
      <div class="addbtns"><button class="soft big" data-cfno>Nej</button><button class="bdark big" data-cfyes>Ja</button></div>
    </div></div>`;
  }

  _bindConfirm() {
    const root = this.shadowRoot;
    const close = () => {
      this._confirm = null;
      this._render();
    };
    root.querySelector("[data-cfno]").addEventListener("click", close);
    root.querySelector("[data-cfx]").addEventListener("click", (e) => {
      if (e.target === e.currentTarget) close();
    });
    const yes = root.querySelector("[data-cfyes]");
    if (yes) yes.addEventListener("click", () => {
      const a = this._confirm;
      close();
      a.run();
    });
    root.querySelectorAll("[data-pin]").forEach((b) => b.addEventListener("click", () => {
      const c = this._confirm;
      const k = b.getAttribute("data-pin");
      const pin = String(this._config.adult_pin);
      c.bad = false;
      c.typed = k === "⌫" ? (c.typed || "").slice(0, -1) : ((c.typed || "") + k).slice(0, pin.length);
      if (c.typed.length === pin.length) {
        if (c.typed === pin) { close(); c.run(); return; }
        c.typed = "";
        c.bad = true;
      }
      this._render();
    }));
  }

  /* ---------- v1.79: telefon ---------- */
  // Smalle skærme får egen forside, fast menu og musiklinje nederst og en indkøbsliste til butikken. Resten af siderne er
  // de samme som på tavlen. Sættes phone: false i opsætningen, bruges det gamle layout.
  _fon() {
    return this._config.phone !== false && this._glas() && matchMedia("(max-width: 600px)").matches;
  }

  // Hvem holder telefonen? #navn i adressen, people[].user, eller den person i Home Assistant, som brugeren er koblet til.
  _me() {
    const u = (this._hass && this._hass.user) || {};
    const people = this._config.people;
    const byHash = this._meKey && this._person(this._meKey);
    if (byHash) return byHash;
    const un = String(u.name || "").toLowerCase();
    const byUser = un && people.find((p) => String(p.user || "").toLowerCase() === un);
    if (byUser) return byUser;
    if (!u.id) return null;
    const st = Object.values(this._hass.states).find((s) => s.entity_id.startsWith("person.") && s.attributes.user_id === u.id);
    const first = String((st && st.attributes.friendly_name) || "").trim().toLowerCase().split(/\s+/)[0];
    return (first && people.find((p) => p.name.toLowerCase() === first)) || null;
  }

  _fonDish() {
    for (const sec of (this._config.house && this._config.house.sections) || []) for (const t of sec.tiles || []) if (t.type === "dishwasher") return t;
    return null;
  }

  _fonEntities() {
    const d = this._fonDish();
    return d ? [d.state, d.status].filter(Boolean) : [];
  }

  /* --- forsiden --- */
  _fonHead(now) {
    const w = this._st(this._config.weather);
    const t = w && w.attributes.temperature;
    return `<header class="fhead"><div><h1>${cap(DAY_LONG[now.getDay()])}</h1><span>${now.getDate()}. ${MONTHS[now.getMonth()]}, uge ${isoWeek(now)}</span></div>
      ${w ? `<button class="fwx" data-openweather aria-label="Åbn vejret"><b>${t != null ? Math.round(t) : "–"}°</b><span>${esc(WEATHER_TEXT[w.state] || "Vejret")}</span></button>` : ""}</header>`;
  }

  _fonNext(me, now) {
    const lim = addDays(startOfDay(now), 8);
    return this._events
      .filter((e) => (e.kind === "event" || e.kind === "work") && !e.allDay && e.start > now && e.start < lim && (!me || e.people.includes(me.key) || (!e.people.length && !e.info)))
      .sort((a, b) => a.start - b.start)[0] || null;
  }

  _fonRel(d, now) {
    const n = Math.round((startOfDay(d) - startOfDay(now)) / 86400000);
    if (n > 0) return `${n === 1 ? "i morgen" : DAY_LONG[d.getDay()]} kl. ${hm(d)}`;
    const min = Math.max(1, Math.ceil((d - now) / 60000));
    const h = Math.floor(min / 60), m = min % 60;
    if (!h) return `om ${m} min`;
    return `om ${h} ${h === 1 ? "time" : "timer"}${m ? ` og ${m} min` : ""}`;
  }

  _fonRows(day, now, skip) {
    const isToday = sameDay(day, now);
    const rows = this._onDay(day)
      .filter((e) => e !== skip && ["event", "work", "holiday", "birthday"].includes(e.kind) && (!isToday || e.end > now))
      .map((e) => {
        const full = e.allDay || (e.start <= day && e.end >= addDays(day, 1));
        const on = !full && (isToday ? e.start <= now : e.start < day);
        const icon = e.kind === "birthday" ? "mdi:cake-variant" : e.kind === "holiday" ? "mdi:flag-variant" : full ? "mdi:calendar-blank-outline" : "";
        return { at: full ? 0 : on ? 1 : +e.start, t: full ? "" : on ? "Nu" : hm(e.start), icon, title: this._plainTitle(e), sub: on ? `til ${hm(e.end)}` : "", who: this._badges(e) };
      });
    for (const p of this._config.people) {
      const b = this._schoolBlocks(p.key, day);
      if (!b.length) continue;
      const at = (x) => { const [h, m] = String(x).split(":").map(Number); return new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m || 0); };
      const s = at(b[0].s), e = at(b[b.length - 1].e);
      const who = this._badges({ people: [p.key] });
      if (!isToday) rows.push({ at: +s, t: hm(s), title: "Skole", sub: `til ${hm(e)}`, who });
      else if (e > now) rows.push({ at: +e, t: hm(e), title: `${p.name} får fri`, sub: "", who });
    }
    return rows.sort((a, b) => a.at - b.at);
  }

  _fonRow(r) {
    return `<div class="frow" data-opencal role="button" tabindex="0"><span class="ft">${r.icon ? `<ha-icon icon="${r.icon}"></ha-icon>` : r.t}</span><span class="fn">${esc(r.title)}${r.sub ? `<small>${r.sub}</small>` : ""}</span><span class="fw">${r.who}</span></div>`;
  }

  // %REL% er teksten "om 2 timer", som ændrer sig hvert minut uden at resten af forsiden skal tegnes om.
  _fonCards(now) {
    const me = this._me();
    const today = startOfDay(now), tom = addDays(today, 1);
    const nx = this._fonNext(me, now);
    const nxToday = nx && nx.start < tom;
    const wx = (this._st(this._config.weather) || {}).state;
    const art = skyArt(wx, this._dark());
    const next = `<div class="fhero ${art ? "art" : ""}"><div class="card fnext" data-opencal role="button" tabindex="0"><span>${me ? "Næste for dig" : "Næste aftale"}</span>${nx ? `<b>${esc(this._plainTitle(nx))}${nxToday ? ` kl. ${hm(nx.start)}` : ""}</b><span id="fnrel">%REL%</span>` : `<b>Ingen aftaler</b><span>de næste 7 dage</span>`}</div>${art ? `<button class="fart" data-openweather aria-label="Vejret: ${esc(WEATHER_TEXT[wx] || wx)}">${art}</button>` : ""}</div>`;
    const eve = this._config.evening_from !== false && now.getHours() >= Number(this._config.evening_from ?? 19);
    // Er skærmen lav, står resten som "3 mere" i overskriften i stedet for på sin egen linje.
    const tight = this._fonMax || 0;
    const cut = (n) => (tight ? Math.min(n, tight) : n);
    const list = (rows, max) => rows.slice(0, cut(max)).map((r) => this._fonRow(r)).join("") + (rows.length > max && !tight ? `<button class="frow fmore" data-opencal><span class="fn">${rows.length - max} mere i kalenderen</span><ha-icon icon="mdi:chevron-right"></ha-icon></button>` : "");
    const head = (t, rows, max) => `<div class="fhd"><h2>${t}</h2>${tight && rows.length > cut(max) ? `<button data-opencal aria-label="${rows.length - cut(max)} mere i kalenderen">${rows.length - cut(max)} mere<ha-icon icon="mdi:chevron-right"></ha-icon></button>` : ""}</div>`;
    const rest = this._fonRows(today, now, nxToday ? nx : null);
    // Dagens opgaver: mine og dem, ingen har taget.
    const c = this._chCfg();
    const done = c ? new Set(this._chDoneToday().map((d) => String(d.id))) : null;
    const mine = (t) => !me || t.who.includes(me.key);
    const tasks = c ? this._chTasks().filter((t) => t.due && t.due < tom && !done.has(String(t.id)) && (mine(t) || !t.who.length)).sort((a, b) => mine(b) - mine(a) || a.due - b.due) : [];
    const tRow = (t) => {
      const late = this._chLate(t);
      return `<div class="frow ftask ${this._chBusy === t.id ? "busy" : ""}">${this._chBox(t.id)}<span class="fn">${esc(t.name)}${late > 0 ? `<small>${late} ${late === 1 ? "dag" : "dage"} over</small>` : ""}</span><span class="fw">${this._badges({ people: t.who })}</span></div>`;
    };
    const tMore = tasks.length > 2 ? (me ? `<button class="frow fmore" data-person="${esc(me.key)}"><span class="fn">${tasks.length - 2} ${tasks.length === 3 ? "opgave" : "opgaver"} mere</span><ha-icon icon="mdi:chevron-right"></ha-icon></button>` : `<div class="frow fmore"><span class="fn">${tasks.length - 2} ${tasks.length === 3 ? "opgave" : "opgaver"} mere</span></div>`) : "";
    const tHtml = tasks.slice(0, 2).map(tRow).join("") + tMore;
    const both = eve || !rest.length;
    const morgen = both ? this._fonRows(tom, now, nx && !nxToday ? nx : null) : [];
    const cToday = rest.length || tHtml ? `<div class="card flist">${head(rest.length ? "Resten af dagen" : "Opgaver i dag", rest, 4)}${list(rest, 4)}${tHtml}</div>` : "";
    const cTom = both ? `<div class="card flist">${head("I morgen", morgen, rest.length || tHtml ? 3 : 5)}${morgen.length ? list(morgen, rest.length || tHtml ? 3 : 5) : `<div class="frow"><span class="fn fdim">Ingen aftaler</span></div>`}</div>` : "";
    return { nx, html: next + cToday + cTom };
  }

  _fonTile(o) {
    const at = o.act != null ? `data-hact="${o.act}"` : o.page ? `data-page="${o.page}"${o.at ? ` data-at="${o.at}"` : ""}` : o.attr || "";
    const tag = at ? "button" : "div";
    return `<${tag} class="card ftile ${o.cls || ""}" ${at}>${o.img || `<ha-icon icon="${o.icon}"${o.color ? ` style="color:${o.color}"` : ""}></ha-icon>`}<span><b>${o.big}</b><small>${o.small}</small></span></${tag}>`;
  }

  _fonTiles(now) {
    this._hActions = [];
    const out = [];
    const today = startOfDay(now);
    // Elpris nu og den billigste time i resten af døgnet (i døgnets sidste time: i morgen).
    const pst = this._st((this._config.energy || {}).price);
    if (pst) {
      const a = pst.attributes;
      const map = (x) => (x || []).map((r) => ({ t: new Date(r.hour), p: Number(r.price) + this._extra() })).filter((r) => Number.isFinite(r.p));
      const day = map(a.raw_today);
      const step = day.length > 1 ? day[1].t - day[0].t : 3600000;
      let fut = day.filter((r) => +r.t + step > +now), pre = "billigst kl. ";
      const hk = (t) => (t.getMinutes() ? hm(t) : String(t.getHours()));
      if (fut.length < 2 && a.tomorrow_valid) { fut = map(a.raw_tomorrow); pre = "i morgen billigst kl. "; }
      const best = fut.length ? fut.reduce((m, r) => (r.p < m.p ? r : m)) : null;
      const cur = Number(a.current_price ?? pst.state) + this._extra();
      out.push(this._fonTile({ icon: "mdi:lightning-bolt", page: "energy", big: Number.isFinite(cur) ? `${this._kr(cur)} kr.` : "–", small: !best ? "elpris nu" : best.t <= now ? "billigst lige nu" : pre + hk(best.t) }));
    }
    const d = this._fonDish();
    if (d) out.push(this._fonDishTile(d));
    // Min egen bil: owner i opsætningen, ellers samme nummer i rækken som personen.
    const cars = this._cars();
    if (cars.length) {
      const me = this._me();
      const car = (me && (cars.find((x) => x.owner === me.key) || cars[this._config.people.indexOf(me)])) || cars[0];
      const soc = this._num(car.battery), km = this._num(car.range), ch = this._isCharging(car);
      out.push(this._fonTile({ icon: ch ? "mdi:car-electric" : "mdi:car-side", page: "energy", at: `.car${cars.indexOf(car)}`, cls: ch ? "on" : "", big: soc == null ? "–" : `${Math.round(soc)} %`, small: `${esc(car.name || "Bil")}${soc == null ? ", ingen data" : ch ? ", lader" : km != null ? `, ${Math.round(km)} km` : ""}` }));
    }
    const nd = this._config.waste ? Number(this._config.waste.days_before ?? 2) : -1;
    let w = null;
    for (let i = 0; i <= nd && !w; i++) {
      const l = this._wasteOn(addDays(today, i));
      if (l.length) w = { i, l };
    }
    if (w) out.push(this._fonTile({ attr: "data-opencal", img: this._wasteIcon(w.l[0], 30), big: w.i === 0 ? "I dag" : w.i === 1 ? "I morgen" : cap(DAY_LONG[addDays(today, w.i).getDay()]), small: w.l.map((x) => esc(x.title)).join(", ") }));
    const f = (this._forecast || []).find((x) => sameDay(new Date(x.datetime), addDays(today, 1)));
    if (f && out.length % 2) out.push(this._fonTile({ attr: "data-openweather", icon: WEATHER_ICON[f.condition] || "mdi:weather-cloudy", big: `${Math.round(f.temperature)}°`, small: "i morgen" }));
    return out.length ? `<div class="ftiles">${out.join("")}</div>` : "";
  }

  _fonDishTile(t) {
    const s = this._st(t.state)?.state || "unavailable";
    const st = this._st(t.status);
    const txt = st && Date.now() - Date.parse(st.last_changed) < 24 * 3600000 ? st.state : "";
    const tid = (re) => { const m = re.exec(txt); return m ? `${Number(m[1])}.${m[2]}` : ""; };
    const icon = t.icon || "mdi:dishwasher";
    const add = (run, confirm) => this._hActions.push({ run, confirm }) - 1;
    if (s === "delayedstart") {
      const at = tid(/starter\s+(?:kl\.?\s*)?(\d{1,2})[:.](\d{2})/i);
      return this._fonTile({ icon: "mdi:dishwasher-alert", cls: "on", big: at ? `Kl. ${at}` : "Planlagt", small: "opvask starter",
        act: t.cancel_button ? add(() => this._runEntity(t.cancel_button), t.cancel_confirm || "Annullér den udskudte start på opvaskeren?") : null });
    }
    if (t.plan_script && (s === "ready" || s === "inactive")) {
      if (Date.now() - (this._fdAt || 0) < 30000) return this._fonTile({ icon, cls: "on", big: "Planlægger", small: "finder den billigste tid" });
      const run = () => { this._fdAt = Date.now(); setTimeout(() => this._render(), 30500); this._runEntity(t.plan_script); this._render(); };
      return this._fonTile({ icon, cls: "go", big: esc(t.plan_label || "Opvask billigt"), small: "planlæg nu", act: add(run, t.plan_confirm || "Start opvasken, når strømmen er billigst?") });
    }
    const end = tid(/færdig\s+(?:ca\.?\s*)?(?:kl\.?\s*)?(\d{1,2})[:.](\d{2})/i);
    const M = { run: ["Kører", end ? `opvask, færdig ca. ${end}` : "opvask"], finished: ["Færdig", "opvasken er klar"], pause: ["Pause", "opvask"], actionrequired: ["Tjek den", "opvaskeren skal have hjælp"], error: ["Fejl", "opvaskeren"], aborting: ["Stopper", "opvask"], inactive: ["Slukket", "opvaskeren"], ready: ["Klar", "opvaskeren"] };
    const [big, small] = M[s] || ["Ingen kontakt", "opvaskeren er slukket"];
    return this._fonTile({ icon, cls: s === "run" || s === "finished" ? "on" : ["unavailable", "unknown"].includes(s) ? "off" : "", big, small, attr: `data-more="${esc(t.state)}"` });
  }

  _greySky() {
    return /cloudy|rain|pouring|snow|hail|fog|lightning/.test(String((this._st(this._config.weather) || {}).state).replace("partlycloudy", ""));
  }

  _fonHome(now) {
    this._fonMax = 0;
    const main = this._fonMain(now);
    const grey = this._greySky();
    return `<i class="fsky ${grey ? "grey" : ""}" aria-hidden="true">${this._dark() && !grey ? skyStars(390, 300) : ""}</i>${this._fonHead(now)}${main}`;
  }

  _fonMain(now) {
    const c = this._fonCards(now);
    this._fonSig = c.html;
    return `<main class="fmain">${this._msgText() ? this._renderMessage(true) : ""}${c.html.replace("%REL%", c.nx ? this._fonRel(c.nx.start, now) : "")}${this._fonTiles(now)}</main>`;
  }

  // Forsiden skal kunne ses uden at rulle: først strammes luften, så vises færre aftaler ("3 mere i kalenderen").
  // Kører lige efter tegningen og før knapperne kobles til, så intet hopper.
  _fonFit(now) {
    const root = this.shadowRoot, wrap = root.querySelector(".wrap"), pr = root.querySelector(".fsafe");
    if (!wrap) return;
    if (pr) wrap.style.setProperty("--ftop", Math.max(0, pr.offsetHeight - Math.max(0, this.getBoundingClientRect().top + window.scrollY)) + "px");
    const main = root.querySelector(".fmain"), bar = root.querySelector(".fmp") || root.querySelector(".fnav");
    if (this._page || !main || !bar) return;
    const over = () => root.querySelector(".fmain").getBoundingClientRect().bottom + window.scrollY > bar.getBoundingClientRect().top - (wrap.classList.contains("ftight") ? 8 : 16);
    if (!over()) return;
    wrap.classList.add("ftight");
    for (this._fonMax = 5; this._fonMax > 2 && over(); ) {
      this._fonMax--;
      root.querySelector(".fmain").outerHTML = this._fonMain(now);
    }
    if (this._fonMax === 5) this._fonMax = 0;
    if (over()) wrap.classList.add("ftight2");
  }

  // Hvert 15. sekund: ret "om 2 timer", og tegn kun om, når en aftale er slut, eller musikken har skiftet uden besked.
  _fonTick(now) {
    if (!this._hass || this._mDrag) return;
    if (this._fonBar() !== this._fonBarHtml) return this._render();
    if (this._page) return;
    const c = this._fonCards(now);
    if (c.html !== this._fonSig) return this._render();
    const el = this.shadowRoot.getElementById("fnrel");
    const v = c.nx ? this._fonRel(c.nx.start, now) : "";
    if (el && el.textContent !== v) el.textContent = v;
  }

  /* --- fast menu og Mere --- */
  _fonNav(count) {
    const pg = this._page;
    const it = [["home", "mdi:home-outline", "Forside"], ["cal", "mdi:calendar-month-outline", "Kalender"]];
    if (this._config.shopping) it.push(["shop", "mdi:basket-outline", "Indkøb"]);
    if (this._config.house) it.push(["house", "mdi:lightbulb-outline", "Hjemmet"]);
    it.push(["more", "mdi:dots-horizontal", "Mere"]);
    const cur = !pg ? "home" : pg === "house3d" || pg === "robot" ? "house" : it.some((x) => x[0] === pg) ? pg : "more";
    return `<nav class="fnav" aria-label="Sider" style="--n:${it.length}">${it.map(([k, ic, l]) => `<button class="${k === cur ? "on" : ""}" data-fnav="${k}" ${k === cur ? 'aria-current="page"' : ""}><span class="fnico"><ha-icon icon="${ic}"></ha-icon>${k === "shop" ? `<i id="fsbadge" ${count ? "" : "hidden"}>${count}</i>` : ""}</span>${l}</button>`).join("")}</nav>`;
  }

  _fonMore() {
    const row = (attr, icon, label) => `<button class="frow" ${attr}><ha-icon icon="${esc(icon)}"></ha-icon><span class="fn">${esc(label)}</span><ha-icon class="fgo" icon="mdi:chevron-right"></ha-icon></button>`;
    const rows = (this._config.buttons || []).map((b, i) => (b.popup === "shopping" || b.page === "house" ? "" : row(`data-nav="${i}"`, b.icon, b.label)));
    rows.push(row("data-openweather", "mdi:weather-partly-cloudy", "Vejret"));
    if (this._h3Cfg()) rows.push(row(`data-page="house3d"`, "mdi:cube-outline", "Huset i 3D"));
    if (this._st(this._config.message)) rows.push(row("data-msgedit", "mdi:pencil-outline", this._msgText() ? "Ret beskeden til alle" : "Skriv en besked til alle"));
    return `<header class="fhead"><div><h1>Mere</h1></div><button class="fham" data-hamenu><ha-icon icon="mdi:menu"></ha-icon>Home Assistant</button></header><main class="fmain">
      <div class="fpeople">${this._config.people.map((p) => `<button class="card" data-person="${esc(p.key)}" style="--pc:${p.color}"><span class="badge">${esc(p.key)}</span><b>${esc(p.name)}</b></button>`).join("")}</div>
      <div class="card flist">${rows.join("")}</div></main>`;
  }

  /* --- musiklinjen --- */
  // Følger den højttaler, der spiller. Er alt stille, bliver den senest valgte stående.
  _fonMusic() {
    const ps = this._musicPlayers().filter((p) => !this._mDown(p));
    if (!ps.length) return null;
    const plays = (p) => { const l = this._mGroup(p)[0]; const s = this._st(l); return (s && s.state === "playing" && !this._isInput(s)) || !!(this._mRadio(p) || {}).on; };
    let t = this._musicTarget();
    if (this._page !== "music" && !(t && ps.includes(t) && plays(t))) {
      const keep = this._mRadOff; // _mRadio rydder den huskede station, når den spørges om en anden gruppe
      const p = ps.find(plays) || (ps.includes(t) ? t : ps[0]);
      this._mRadOff = keep;
      if (p !== t) { t = p; this._mTarget = p.entity; }
    }
    const ids = this._mGroup(t);
    const rad = this._mRadio(t);
    const st = this._st(ids[0]) || this._st(t.entity);
    const a = (st && st.attributes) || {};
    const input = !rad && this._isInput(st);
    const on = rad ? rad.on : !!st && st.state === "playing";
    const names = ids.map((id) => ps.find((p) => p.entity === id)).filter(Boolean).map((p) => this._mName(p));
    const room = names.length > 1 ? `${names[0]} + ${names.length - 1}` : names[0] || this._mName(t);
    let title = "", artist = "", img = "";
    if (rad) {
      [title, artist] = this._mRadioTxt(rad);
      const h = this._mHeos(rad.lead)?.attributes || {};
      if (rad.on) img = h.entity_picture_local || h.entity_picture || "";
    } else if (input) title = on ? this._mStatus(st) : "";
    else if (st && ["playing", "paused"].includes(st.state)) { title = a.media_title || a.media_artist || ""; artist = a.media_title ? a.media_artist || "" : ""; img = a.entity_picture_local || a.entity_picture || ""; }
    return { t, ids, rad, st, input, on, room, title, artist, img, vol: Math.max(...this._pvNow(ids)) };
  }

  _fonBar() {
    if (this._page === "shop") return "";
    const m = this._fonMusic();
    if (!m) return "";
    const b = (attr, icon, label, cls) => `<button class="fmb ${cls || ""}" ${attr} aria-label="${label}"><ha-icon icon="${icon}"></ha-icon></button>`;
    const play = m.input && m.on ? "" : b("data-fmplay", m.on ? "mdi:pause" : "mdi:play", m.on ? "Pause" : `Fortsæt i ${esc(m.room)}`, "fmplay");
    return `<section class="fmp ${m.on ? "on" : ""}" aria-label="Musik"><button class="fmopen" data-fmopen aria-label="Åbn musikstyring">${this._mImg(m.on ? m.img : "", "fcv")}<span><b>${esc(m.on ? m.title || "Musik" : `Fortsæt i ${m.room}`)}</b><small>${m.on ? `${esc(m.room)}, lyd <span class="fmv">${m.vol}</span>` : esc(m.title || "Ingen musik lige nu")}</small></span></button>
      ${m.on ? b(`data-fmvol="-2"`, "mdi:volume-minus", "Skru ned") : ""}${play}${m.on ? b(`data-fmvol="2"`, "mdi:volume-plus", "Skru op") : ""}</section>`;
  }

  _fonSheet() {
    const m = this._fonMusic();
    if (!m) return "";
    const lead = m.ids[0];
    const ps = this._musicPlayers();
    const chips = ps.map((p) => {
      const inG = m.ids.includes(p.entity), dead = this._mDown(p);
      const attr = m.on ? (p.entity === lead ? 'aria-disabled="true"' : `data-mgroup="${esc(p.entity)}"`) : `data-mtarget="${esc(p.entity)}"`;
      return `<button class="fchip ${inG ? "on" : ""}" ${attr} aria-pressed="${inG}" ${dead ? "disabled" : ""}>${esc(this._mName(p))}</button>`;
    }).join("");
    const vols = ps.filter((p) => m.ids.includes(p.entity) && !this._mDown(p)).map((p) => {
      const v = Math.round(this._mVol(p) * 100);
      return `<div class="fvol"><b>${esc(this._mName(p))}</b><div class="volrow"><ha-icon icon="mdi:volume-${!v ? "off" : v < 35 ? "low" : v < 70 ? "medium" : "high"}"></ha-icon><input type="range" min="0" max="100" step="2" value="${v}" data-mvol="${esc(p.entity)}" aria-label="Lydstyrke ${esc(this._mName(p))}" style="--v:${v}%"><span class="volnum">${v}</span></div></div>`;
    }).join("");
    const btn = (attr, ic, l, c) => `<button class="fctl ${c || ""}" ${attr} aria-label="${l}"><ha-icon icon="${ic}"></ha-icon></button>`;
    const skip = !m.rad && !m.input;
    return `<div class="overlay fsheet" data-fmclose><div class="fsh" role="dialog" aria-modal="true" aria-label="Musik">
      <button class="fgrip" data-fmclosebtn aria-label="Luk"><i></i></button>
      <div class="fsnow">${this._mImg(m.img, "fcv big")}<div><b>${esc(m.title || "Ingen musik lige nu")}</b><span>${esc(m.artist || m.room)}</span></div></div>
      ${m.input && m.on ? "" : `<div class="fctls">${skip ? btn(`data-mctl="media_previous_track"`, "mdi:skip-previous", "Forrige") : ""}${btn("data-fmplay", m.on ? "mdi:pause" : "mdi:play", m.on ? "Pause" : "Afspil", "pri")}${skip ? btn(`data-mctl="media_next_track"`, "mdi:skip-next", "Næste") : ""}</div>`}
      <h2>${m.on ? "Spiller i" : "Spil i"}</h2><div class="fchips">${chips}</div>
      ${vols}
      ${this._renderRadio(m.t)}
      <button class="fwide" data-page="music">Playlister og søgning</button>
    </div></div>`;
  }

  _fonPlay() {
    const m = this._fonMusic();
    if (!m) return;
    if (m.rad) return this._mRadioToggle(m.rad);
    const lead = this._musicPlayers().find((p) => p.entity === m.ids[0]) || m.t;
    const go = () => this._mSvc("media_player", "media_play", { entity_id: lead.entity });
    if (m.on) return this._mSvc("media_player", "media_pause", { entity_id: lead.entity });
    go();
    this._mWatch(lead, go);
    // Er køen tom, sker der ingenting. Det skal man have at vide.
    clearTimeout(this._fpT);
    this._fpT = setTimeout(() => { const n = this._fonMusic(); if (n && !n.on && this._st(lead.entity)?.state === "idle" && !this._mWatchT) this._toast("Der er ikke noget at fortsætte. Vælg en playliste eller radio."); }, 26000);
  }

  _fonBind() {
    const root = this.shadowRoot;
    const all = (s, fn) => root.querySelectorAll(s).forEach(fn);
    all("[data-fnav]", (b) => b.addEventListener("click", () => {
      const k = b.getAttribute("data-fnav"), to = k === "home" ? null : k;
      if ((this._page || null) === to) return window.scrollTo({ top: 0, behavior: "smooth" });
      if (k === "cal") this._calFilter = "all";
      this._openPage(to);
    }));
    all("[data-hamenu]", (b) => b.addEventListener("click", () => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }))));
    all("[data-fmopen]", (b) => b.addEventListener("click", () => {
      if (this._page === "music") return window.scrollTo({ top: 0, behavior: "smooth" });
      this._fmOpen = true;
      this._render();
    }));
    all("[data-fmplay]", (b) => b.addEventListener("click", () => { b.classList.add("busy"); setTimeout(() => b.classList.remove("busy"), 4000); this._fonPlay(); }));
    all("[data-fmvol]", (b) => b.addEventListener("click", () => {
      const m = this._fonMusic();
      if (!m) return;
      this._pvStep(m.ids, Number(b.getAttribute("data-fmvol")));
      const v = Math.max(...this._pvNow(m.ids));
      all(".fmv", (x) => (x.textContent = v));
      clearTimeout(this._fvT);
      this._fvT = setTimeout(() => this._fon() && this._fonBar() !== this._fonBarHtml && !this._mDrag && this._render(), 3100);
    }));
    const ov = root.querySelector("[data-fmclose]");
    if (ov) {
      const close = () => { this._fmOpen = false; this._mDrag = false; this._render(); };
      ov.addEventListener("click", (e) => e.target === ov && close());
      ov.querySelector("[data-fmclosebtn]").addEventListener("click", close);
    }
    if (this._page === "shop") this._fsBind();
    // HA's egen top kan mangle (kiosk). Så skal siden selv holde afstand til urets og kameraets plads.
    const wrap = root.querySelector(".wrap"), pr = root.querySelector(".fsafe");
    if (wrap && pr) {
      const gap = Math.max(0, pr.offsetHeight - Math.max(0, this.getBoundingClientRect().top + window.scrollY));
      wrap.style.setProperty("--ftop", gap + "px");
    }
  }

  /* --- Indkøb i butikken --- */
  // Afkrydsninger lægges først i en kø på telefonen, så de også holder, når der ikke er dækning.
  _fsQ() {
    if (this._fsq) return this._fsq;
    this._fsq = {};
    try {
      for (const [u, v] of Object.entries(JSON.parse(localStorage.getItem("ft_shopq") || "{}"))) if (Date.now() - v[1] < 12 * 3600000) this._fsq[u] = { w: v[0], at: v[1] };
    } catch (e) {}
    return this._fsq;
  }

  _fsSave() {
    const o = {};
    for (const [u, v] of Object.entries(this._fsQ())) if (!v.ok) o[u] = [v.w, v.at];
    try { localStorage.setItem("ft_shopq", JSON.stringify(o)); } catch (e) {}
  }

  _fsItems() {
    const q = this._fsQ(), items = this._shopItems || [];
    if (!this._shopItems || !Object.keys(q).length) return items;
    for (const u of Object.keys(q)) {
      const i = items.find((x) => x.uid === u);
      if (!i || (!q[u].busy && i.status === q[u].w) || (q[u].ok && Date.now() - q[u].ok > 10000)) delete q[u];
    }
    this._fsSave();
    return items.map((i) => (q[i.uid] ? { ...i, status: q[i.uid].w } : i));
  }

  _fsWish(i) {
    const wp = (this._config.wish_prefix || "Ønske").toLowerCase(), s = i.summary.toLowerCase();
    return s.startsWith(wp + ":") || s.startsWith(wp + " (");
  }

  _fsCount() {
    return this._fsItems().filter((i) => i.status === "needs_action" && !this._fsWish(i)).length;
  }

  _fsTick(uid) {
    const i = this._fsItems().find((x) => x.uid === uid);
    if (!i) return;
    // Rækken bliver stående, til man holder en lille pause, så den næste vare ikke flytter sig under fingeren.
    this._fsHold = this._fsHold || new Map();
    if (!this._fsHold.has(uid)) this._fsHold.set(uid, i.status);
    clearTimeout(this._fsHT);
    this._fsHT = setTimeout(() => { this._fsHold.clear(); this._fsDraw(); }, 1500);
    this._fsQ()[uid] = { w: i.status === "completed" ? "needs_action" : "completed", at: Date.now() };
    this._fsSave();
    this._fsFlush();
    this._fsDraw();
  }

  async _fsFlush() {
    clearTimeout(this._fsT);
    const q = this._fsQ();
    const open = Object.entries(q).filter(([, v]) => !v.ok && !(v.busy && Date.now() - v.busy < 20000));
    const up = this._hass && this._hass.connected !== false;
    if (up)
      await Promise.all(open.map(async ([u, v]) => {
        v.busy = Date.now();
        try {
          await this._hass.callService("todo", "update_item", { item: u, status: v.w }, { entity_id: this._config.shopping }, false);
          v.ok = Date.now();
        } catch (e) {
          v.n = (v.n || 0) + 1;
          // Med forbindelse og flere afvisninger i træk er det Home Assistant, der siger nej.
          if (this._hass.connected !== false && v.n >= 5 && q[u] === v) { delete q[u]; this._toast("En afkrydsning kunne ikke gemmes."); }
          console.warn("Familietavle: indkøb", e);
        }
        v.busy = 0;
      }));
    this._fsSave();
    if (Object.values(q).some((v) => !v.ok)) this._fsT = setTimeout(() => this._fsFlush(), 4000);
    this._fsDraw();
  }

  _fsRank(name) {
    const n = name.toLowerCase();
    if (!this._fsCat) {
      this._fsCat = [];
      for (const c of this._config.shopping_categories || []) for (const g of c.groups || [{ items: c.items || [] }]) for (const it of g.items || []) this._fsCat.push(it.toLowerCase());
    }
    const x = this._fsCat.indexOf(n);
    if (x >= 0) return x;
    let best = -1;
    const words = ` ${n.replace(/[^\p{L}\p{N}]+/gu, " ")} `;
    this._fsCat.forEach((c, k) => { if (words.includes(` ${c} `) && (best < 0 || c.length > this._fsCat[best].length)) best = k; });
    return best < 0 ? 1e6 : best;
  }

  _fsBody() {
    if (!this._shopItems) return `<div class="card flist"><div class="frow"><span class="fn fdim">${this._st(this._config.shopping) ? "Henter listen" : "Indkøbslisten er ikke tilgængelig"}</span></div></div>`;
    const items = this._fsItems();
    const hold = this._fsHold || new Map();
    const at = (i) => hold.get(i.uid) || i.status;
    const sort = (l) => l.map((i, k) => [this._fsRank(i.summary), k, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
    const row = (i) => `<button class="fsrow ${i.status === "completed" ? "x" : ""}" data-fsu="${esc(i.uid)}" role="checkbox" aria-checked="${i.status === "completed"}"><i><ha-icon icon="mdi:check-bold"></ha-icon></i><span>${esc(i.summary)}</span></button>`;
    const open = sort(items.filter((i) => at(i) === "needs_action" && !this._fsWish(i)));
    const done = sort(items.filter((i) => at(i) === "completed"));
    const wishes = items.filter((i) => i.status === "needs_action" && this._fsWish(i));
    const wait = Object.values(this._fsQ()).filter((v) => !v.ok).length;
    const off = (this._hass && this._hass.connected === false) || Object.values(this._fsQ()).some((v) => !v.ok && v.n);
    const wish = (i) => {
      const txt = i.summary.replace(/^[^:]*:\s*/, ""), who = (i.summary.match(/\(([^)]+)\)/) || [])[1];
      return `<div class="fswish"><span>${esc(txt)}${who ? `<small>${esc(who)}</small>` : ""}</span><button data-fswok="${esc(i.uid)}" data-txt="${esc(txt)}">Køb</button><button data-fswno="${esc(i.uid)}">Nej tak</button></div>`;
    };
    return `${off ? `<div class="fsoff"><ha-icon icon="mdi:cloud-off-outline"></ha-icon>Ingen forbindelse. ${wait ? `${wait} ${wait === 1 ? "afkrydsning" : "afkrydsninger"} gemt på telefonen` : "Du kan stadig krydse af"}</div>` : ""}
      ${open.length ? `<div class="card fslist">${open.map(row).join("")}</div>` : `<div class="card fsdone"><ha-icon icon="mdi:check-circle-outline"></ha-icon><b>${done.length ? "Alt fundet" : "Intet mangler"}</b></div>`}
      ${done.length ? `<h2 class="fsh2">I kurven</h2><div class="card fslist">${done.map(row).join("")}</div><button class="fwide" data-fsclear>Færdig med at handle</button>` : ""}
      ${wishes.length ? `<div class="card fslist"><button class="fswh" data-fsw aria-expanded="${!!this._fsW}"><span>${wishes.length} ${wishes.length === 1 ? "ønske" : "ønsker"}</span><ha-icon icon="mdi:chevron-${this._fsW ? "up" : "down"}"></ha-icon></button>${this._fsW ? wishes.map(wish).join("") : ""}</div>` : ""}`;
  }

  _fsHeadTxt() {
    const n = this._fsCount();
    return !this._shopItems ? "" : n ? `${n} mangler` : this._shopItems.length ? "Alt fundet" : "";
  }

  _fonShop() {
    return `<header class="fhead"><div><h1>Indkøb</h1></div><b id="fscount">${this._fsHeadTxt()}</b></header><main class="fmain">
      <form class="fsadd" autocomplete="off"><input id="shopinput" type="text" placeholder="Tilføj en vare" aria-label="Tilføj en vare" enterkeyhint="done" autocapitalize="sentences"><button type="submit" aria-label="Tilføj"><ha-icon icon="mdi:plus"></ha-icon></button><div id="fssug" hidden></div></form>
      <div id="fsbody">${this._fsBody()}</div></main>`;
  }

  // Tegner kun selve listen, så tastaturet bliver stående, mens man skriver.
  _fsDraw() {
    const root = this.shadowRoot, b = root && root.getElementById("fsbody");
    if (b) {
      const h = this._fsBody();
      if (h !== this._fsHtml) b.innerHTML = this._fsHtml = h;
      root.getElementById("fscount").textContent = this._fsHeadTxt();
    }
    const n = root && root.getElementById("fsbadge");
    if (n) { const c = this._fsCount(); n.hidden = !c; n.textContent = c; }
  }

  _fsTyping() {
    const a = this.shadowRoot && this.shadowRoot.activeElement;
    return !!a && a.id === "shopinput" && this._page === "shop" && this._renderedPage === "shop" && !this._confirm && this._fon() && !!this.shadowRoot.getElementById("fsbody");
  }

  async _fsAdd() {
    const inp = this.shadowRoot.getElementById("shopinput");
    const list = this._splitDraft(inp.value);
    if (!list.length || this._fsAdding) return;
    this._fsAdding = true;
    const left = [];
    for (const v of list) {
      const same = this._fsItems().find((i) => i.summary.toLowerCase() === v.toLowerCase());
      if (same) { if (same.status === "completed") this._fsTick(same.uid); continue; }
      try {
        if (this._hass.connected === false) throw new Error("ingen forbindelse");
        await this._hass.callService("todo", "add_item", { item: cap(v) }, { entity_id: this._config.shopping }, false);
      } catch (e) { left.push(v); }
    }
    this._fsAdding = false;
    this._shopDraft = left.join(", ");
    const now = this.shadowRoot.getElementById("shopinput");
    if (now) now.value = this._shopDraft;
    this._fsSug();
    if (left.length) this._toast("Ingen forbindelse. Varen er ikke tilføjet endnu, prøv igen om lidt.");
  }

  _fsSug() {
    const box = this.shadowRoot.getElementById("fssug"), inp = this.shadowRoot.getElementById("shopinput");
    if (!box || !inp) return;
    const tok = inp.value.split(",").pop().trim().toLowerCase();
    const hit = [];
    if (tok.length >= 2)
      for (const c of this._config.shopping_categories || []) for (const g of c.groups || [{ items: c.items || [] }]) for (const it of g.items || []) if (it.toLowerCase().includes(tok) && it.toLowerCase() !== tok && !hit.includes(it)) hit.push(it);
    hit.sort((a, b) => a.toLowerCase().indexOf(tok) - b.toLowerCase().indexOf(tok) || a.length - b.length);
    box.innerHTML = hit.slice(0, 4).map((x) => `<button type="button" data-fss="${esc(x)}">${esc(x)}</button>`).join("");
    box.hidden = !hit.length;
  }

  _fsBind() {
    const root = this.shadowRoot;
    const inp = root.getElementById("shopinput"), form = root.querySelector(".fsadd"), body = root.getElementById("fsbody");
    this._fsHtml = null;
    inp.value = this._shopDraft || "";
    inp.addEventListener("input", () => { this._shopDraft = inp.value; this._fsSug(); });
    inp.addEventListener("focus", () => root.querySelector(".wrap").classList.add("ftyping"));
    inp.addEventListener("blur", () => {
      setTimeout(() => {
        const a = this.shadowRoot.activeElement;
        if (a && a.id === "shopinput") return;
        const w = this.shadowRoot.querySelector(".wrap");
        if (w) w.classList.remove("ftyping");
        const s = this.shadowRoot.getElementById("fssug");
        if (s) s.hidden = true;
        if (this._fsPend) { this._fsPend = false; this._render(); }
      }, 200);
    });
    // Knapperne må ikke tage fokus fra feltet, for så lukker tastaturet mellem hver vare.
    form.addEventListener("mousedown", (e) => { if (e.target !== inp) e.preventDefault(); });
    form.addEventListener("submit", (e) => { e.preventDefault(); this._fsAdd(); });
    root.getElementById("fssug").addEventListener("click", (e) => {
      const b = e.target.closest("[data-fss]");
      if (!b) return;
      const p = inp.value.split(",");
      p[p.length - 1] = b.getAttribute("data-fss");
      inp.value = p.map((x) => x.trim()).join(", ");
      this._fsAdd();
    });
    body.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-fsu")) return this._fsTick(b.getAttribute("data-fsu"));
      if (b.hasAttribute("data-fsw")) { this._fsW = !this._fsW; return this._fsDraw(); }
      if (b.hasAttribute("data-fswok")) { const t = b.getAttribute("data-txt"), u = b.getAttribute("data-fswok"); return this._wishAsk(`Køb «${t}»?`, () => this._shop("update_item", { item: u, rename: t })); }
      if (b.hasAttribute("data-fswno")) { const u = b.getAttribute("data-fswno"); return this._wishAsk("Sig nej tak til ønsket?", () => this._shop("remove_item", { item: u })); }
      if (b.hasAttribute("data-fsclear")) {
        const n = this._fsItems().filter((i) => i.status === "completed").length;
        this._confirm = { confirm: `Fjern ${n === 1 ? "varen" : `de ${n} varer`} i kurven fra listen?`, run: () => {
          if (this._hass.connected === false || Object.values(this._fsQ()).some((v) => !v.ok)) return this._toast("Afkrydsningerne er ikke sendt endnu. Prøv igen, når der er forbindelse.");
          this._shop("remove_completed_items", {});
        } };
        this._render();
      }
    });
  }

  _render() {
    if (this._softRun) return void (this._softRun.pend = true);
    if (!this.shadowRoot || !this._config) return;
    const fon = this._fon();
    if (fon && this._shopOpen) { this._shopOpen = false; this._page = "shop"; }
    if (!fon && (this._page === "shop" || this._page === "more")) { this._shopOpen = this._page === "shop"; this._page = null; } // telefonen er vendt om
    if (fon && this._fsTyping()) { this._fsPend = true; return this._fsDraw(); }
    const fonOwn = fon && (!this._page || this._page === "shop" || this._page === "more");
    const now = new Date();
    const today = startOfDay(now);
    const dark = this._dark();
    const glas = this._glas();
    const vid = glas && this._vid();
    const todays = this._onDay(today);
    const celebrations = todays.filter((e) => e.kind === "birthday" || e.kind === "holiday");
    const own = celebrations.filter((e) => e.own);
    const banner = own.length
      ? `<div class="banner bday">${FLAG}<ha-icon icon="mdi:cake-variant"></ha-icon>
          <div>${own.map((e) => `<div>${esc(e.name)} fylder ${e.age} år<span class="bage">Tillykke med fødselsdagen!</span></div>`).join("")}</div>${FLAG}</div>`
      : celebrations.length
      ? `<div class="banner"><ha-icon icon="${celebrations[0].kind === "birthday" ? "mdi:cake-variant" : "mdi:flag-variant"}"></ha-icon>
          <div>${celebrations.map((e) => `<div>${esc(e.title)}</div>`).join("")}</div></div>`
      : this._quoteCfg() && this._quoteOf(today)
      ? `<div class="banner quiet bquote"><ha-icon icon="mdi:format-quote-open"></ha-icon><div class="qline">${esc(this._quoteOf(today))}</div></div>`
      : `<div class="banner quiet">${esc(this._config.title)}</div>`;
    const wasteB = this._wasteBanner(today);

    const wpx = (this._config.wish_prefix || "Ønske").toLowerCase();
    const shopCount = (this._shopItems || []).filter((i) => i.status === "needs_action" && !i.summary.toLowerCase().startsWith(wpx)).length;
    const is3d = this._page === "house3d" && !!this._h3Cfg();
    const isRobot = this._page === "robot" && !!this._rmCfg();
    const buttons = (this._config.buttons || [])
      .map((b, i) => {
        const badge = b.popup === "shopping" && shopCount ? `<span class="count">${shopCount}</span>` : "";
        const on = b.popup === "shopping" ? this._shopOpen : !this._shopOpen && !!b.page && b.page === (is3d || isRobot ? "house" : this._page);
        return `<button class="dbtn ${on ? "on" : ""}" data-nav="${i}" ${on ? 'aria-current="page"' : ""}><span class="tico"><ha-icon icon="${esc(b.icon)}"></ha-icon>${badge}</span><span>${esc(b.label)}</span></button>`;
      })
      .join("") + `<button class="dbtn ${!this._shopOpen && this._page === "cal" ? "on" : ""}" data-opencal ${!this._shopOpen && this._page === "cal" ? 'aria-current="page"' : ""}><span class="tico"><ha-icon icon="mdi:calendar-month-outline"></ha-icon></span><span>Kalender</span></button>`;

    const rail = this._config.people
      .map(
        (p) => `<button class="pbtn ${this._page === p.key ? "on" : ""}" data-person="${esc(p.key)}" style="--pc:${p.color}">
          <span class="circle">${esc(p.key)}</span><span class="plabel">${esc(p.name)}</span></button>`
      )
      .join("");

    const isCal = this._page === "cal";
    const isHouse = this._page === "house";
    const isEnergy = this._page === "energy";
    const isMusic = this._page === "music";
    const isYear = this._page === "year";
    const isWeather = this._page === "weather";
    const isSub = is3d || isRobot || isHouse || isEnergy || isMusic || isYear || isWeather;
    const cal = isCal ? this._renderCalendar(today) : null;
    const pageP = this._page && !isCal && !isSub ? this._person(this._page) : null;
    const headerLeft = isSub
      ? `<button class="back" data-home><ha-icon icon="mdi:chevron-left"></ha-icon>Tilbage</button><h1 class="ptitle">${esc(is3d ? this._h3Cfg().title || "Huset" : isRobot ? this._rmCfg().title || "Støvsuger" : isWeather ? "Vejret" : isYear ? this._yCfg().title || "Årshjul" : isMusic ? this._config.music?.title || "Musik" : isEnergy ? this._config.energy?.title || "Energi" : this._config.house?.title || "Hjemmet")}</h1>`
      : isCal
      ? `<button class="back" data-home><ha-icon icon="mdi:chevron-left"></ha-icon>Tilbage</button><h1 class="ptitle">Kalender</h1>`
      : pageP
      ? `<button class="back" data-home><ha-icon icon="mdi:chevron-left"></ha-icon>Hjem</button>
         <div class="date">${fon ? `<h1 class="ptitle">${esc(pageP.name)}</h1>` : `<span class="hello" style="color:${pageP.color}">${vid ? esc(pageP.name) : `Hej ${esc(pageP.name)}!`}</span>`}<span>${DAY_LONG[now.getDay()]} ${now.getDate()}. ${MONTHS[now.getMonth()]} · uge ${isoWeek(now)}</span></div>`
      : `<div id="clock" class="clock">${hm(now).replace(".", ":")}</div>
         <div class="date">${cap(DAY_LONG[now.getDay()])} ${now.getDate()}. ${MONTHS[now.getMonth()]}<span>uge ${isoWeek(now)} · ${now.getFullYear()}</span></div>`;
    const headerRight = is3d || (isHouse && this._h3Cfg()) ? `<div class="hright h3right">${is3d ? this._h3Weather() : `<button class="back h3open" data-page="house3d"><ha-icon icon="mdi:cube-outline"></ha-icon>Se huset i 3D</button>`}<div id="clock" class="clock small">${hm(now).replace(".", ":")}</div></div>` : isSub ? `<div id="clock" class="clock small">${hm(now).replace(".", ":")}</div>` : isCal ? `<div class="pills">${cal.pills}</div>` : pageP ? `<div class="hright">${this._renderCiHead(pageP.key)}<div id="clock" class="clock small">${hm(now).replace(".", ":")}</div></div>` : `<div class="tquick">${this._carChip()}</div>`;

    // v1.53: om aftenen (fra evening_from, standard kl. 19) viser forsidens I dag-kort morgendagen.
    const eveFrom = this._config.evening_from === false ? 99 : Number(this._config.evening_from ?? 19);
    const eve = now.getHours() >= eveFrom;
    const tday = eve ? addDays(today, 1) : today;
    const quiet = banner.includes('class="banner quiet');
    const mainHome = fonOwn ? "" : `
          <section class="col">
            <div class="card grow ${eve ? "tomorrow" : ""}">
              <div class="chead"><h2>${eve ? "I morgen" : "I dag"}</h2>${eve ? "" : `<span class="kgchips">${this._renderKgChips()}</span>`}<span class="sub">${DAY_LONG[tday.getDay()]} ${tday.getDate()}. ${MONTH_SHORT[tday.getMonth()]}</span></div>
              ${vid && !quiet ? banner : ""}
              ${this._renderPresence(now)}
              ${vid && banner.includes("bquote") ? banner : ""}
              ${this._renderMessage(true)}
              ${eve ? this._renderTomorrowExtras(tday) : ""}
              <div class="people">${this._renderToday(tday, eve)}</div>
              ${vid ? `<span class="pdown" hidden aria-hidden="true"><ha-icon icon="mdi:chevron-down"></ha-icon></span>` : ""}
            </div>
            ${vid ? this._renderPriceMini() : this._renderWork(today)}
          </section>
          <section class="col">
            <div class="card grow">
              <div class="chead ucal" data-opencal role="button" tabindex="0" aria-label="Åbn kalenderen"><h2>Næste ${this._config.days_ahead} dage</h2><ha-icon icon="mdi:chevron-right"></ha-icon></div>
              <div class="upcoming">${this._renderUpcoming(today)}</div>
              <button class="umore" data-opencal hidden></button>
            </div>
            ${this._chCfg() && !vid ? this._renderPriceMini() : ""}
          </section>
          <section class="col">
            ${vid ? "" : `<div class="card wclick" data-openweather role="button" tabindex="0" aria-label="Åbn vejret">
              ${this._renderWeather()}
            </div>`}
            ${this._renderChores(null)}
            ${vid ? this._renderWork(today) : ""}
            ${this._chCfg() ? "" : (!vid && this._renderPriceMini()) || `<div class="card grow placeholder"><div class="chead"><h2>Opgaver</h2></div><div class="empty">Kommer snart.</div></div>`}
          </section>`;

    const mainPerson = pageP ? this._renderPersonMain(pageP, today, now) : "";

    const prevMsg = this.shadowRoot.getElementById("msginput");
    if (prevMsg) this._msgDraft = prevMsg.value;
    const prevMs = this.shadowRoot.getElementById("msearch");
    const msFocus = prevMs && this.shadowRoot.activeElement === prevMs ? [prevMs.selectionStart, prevMs.selectionEnd] : null;
    const msgFocus = prevMsg && this.shadowRoot.activeElement === prevMsg ? [prevMsg.selectionStart, prevMsg.selectionEnd] : null;
    const prevInput = this.shadowRoot.getElementById("shopinput");
    const keepVal = prevInput ? prevInput.value : "";
    const keepFocus = prevInput && this.shadowRoot.activeElement === prevInput;
    // v1.42: bevar scroll-positionen i lister og popups, når kortet tegnes om (fx efter tryk på en opgave på mobilen).
    const scrollKey = (el) => el.tagName + "." + String(el.className).replace(/\s*\btight\b/, "");
    const kept = [];
    const seenK = new Map();
    this.shadowRoot.querySelectorAll("*").forEach((el) => {
      const k = scrollKey(el);
      const n = seenK.get(k) || 0;
      seenK.set(k, n + 1);
      if (el.scrollTop > 0 || el.scrollLeft > 0) kept.push([k, n, el.scrollTop, el.scrollLeft]);
    });
    const samePage = this._renderedPage === (this._page || null);
    const winY = window.scrollY;

    if (glas && !fon && !vid) {
      const art = glasArt(this._mood(now), false);
      for (const [k, v] of [["--glb", art.gl], ["--sky", art.sky]]) if (v && this.style.getPropertyValue(k) !== v) this.style.setProperty(k, v);
    }
    const grey = vid && this._greySky();
    const fonBar = fon ? (this._fonBarHtml = this._fonBar()) : "";
    this.shadowRoot.innerHTML = `
      <style>${fon ? fonStyle() : vid ? vidStyle() : glas ? STYLE + GLAS_STYLE : STYLE}</style>
      <div ${this._kbVisible ? `style="--kbh:${this._kbH || 330}px" ` : ""}class="wrap ${this._kbVisible ? "kbopen" : ""} ${dark ? "dark" : "light"} ${this._config.font === "classic" ? "classic" : ""} ${this._config.style === "flat" ? "" : "glow"} ${glas ? `glas ${this._mood(now).replace("morgen", "dag morgen")}${vid ? ` vid${grey ? " grey" : ""}` : ""}${fon ? " fon" + (fonBar ? " fmus" : "") : ""} p-${pageP ? "person" : this._page || "home"}` : ""} ${!isCal && !isSub && !pageP ? this._season(now) : ""}">
        ${fonOwn ? (!this._page ? this._fonHome(now) : this._page === "shop" ? this._fonShop() : this._fonMore()) : `<header class="${!isCal && !isSub && !pageP ? "top" : ""}"${pageP ? ` style="--pc:${pageP.color}"` : ""}>
          ${vid && dark && !grey && !isCal && !isSub && !pageP ? skyStars(1500, 44) : ""}${headerLeft}
          ${vid && !isCal && !isSub && !pageP ? `<div class="hw" data-openweather role="button" tabindex="0" aria-label="Åbn vejret">${this._renderWeather(glas)}</div><div class="bannerrow">${this._countdowns(now)}${wasteB}</div>` : isCal || isSub ? "" : pageP ? (vid && banner.includes("bquote") ? "" : banner) : `<div class="bannerrow">${banner}${this._countdowns(now)}${wasteB}</div>`}
          ${headerRight}
        </header>
        <main class="${isCal ? "calmain" : isHouse ? "housemain" : is3d ? "h3main" : isRobot ? "robotmain" : isEnergy ? "energymain" : isMusic ? "musicmain" : isYear ? "yearmain" : isWeather ? "weathermain" : ""}" style="--pc:${pageP ? pageP.color : "transparent"}">
          ${isCal ? cal.grid : isHouse ? this._renderHouse() : is3d ? this._render3d() : isRobot ? this._renderRobot() : isEnergy ? this._renderEnergy() : isMusic ? this._renderMusic() : isYear ? this._renderYear() : isWeather ? this._renderWeatherPage() : `${pageP ? mainPerson : mainHome}
          <nav class="rail">${rail}</nav>`}
        </main>`}
        ${fon ? `<i class="fsafe"></i>${fonBar}${this._fonNav(this._fsCount())}${this._fmOpen ? this._fonSheet() : ""}` : `<nav class="dock" aria-label="Sider">${buttons}</nav>`}
        ${this._shopOpen ? this._renderShopping() : ""}
        ${this._msgOpen ? this._renderMsgEdit() : ""}
        ${this._chPick ? this._renderChPick() : ""}
        ${pageP && this._rwOpen === pageP.key ? `<div class="overlay" data-rwclose style="--pc:${pageP.color}"><div class="modal rwmodal" role="dialog" aria-modal="true">${this._renderRewards(pageP.key)}<button class="mini" data-rwclosebtn>Luk</button></div></div>` : ""}
        ${this._ciw ? this._renderCiWizard() : ""}
        ${this._admin ? this._renderAdmin() : ""}
        ${this._confirm ? this._renderConfirm() : ""}
      </div>`;
    if (fon) this._fonFit(now);

    this.shadowRoot.querySelectorAll("[data-person]").forEach((b) =>
      b.addEventListener("click", () => {
        const k = b.getAttribute("data-person");
        this._openPage(this._page === k ? null : k);
      })
    );
    this.shadowRoot.querySelectorAll("[data-openweather]").forEach((b) => {
      const go = () => this._openPage("weather");
      b.addEventListener("click", go);
      b.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go()));
    });
    this.shadowRoot.querySelectorAll("[data-opencal]").forEach((b) => {
      const go = () => {
        this._calFilter = b.getAttribute("data-calperson") || "all";
        this._openPage("cal");
      };
      b.addEventListener("click", go);
      if (b.tagName !== "BUTTON") b.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go()));
    });
    this.shadowRoot.querySelectorAll("[data-calf]").forEach((b) =>
      b.addEventListener("click", () => {
        this._calFilter = b.getAttribute("data-calf");
        this._render();
      })
    );
    if (isCal) {
      const wk = (v) => { this._calWeek = v; this._render(); };
      this.shadowRoot.querySelectorAll(".cgrid [data-calweek]").forEach((b) => b.addEventListener("click", () => wk(Number(b.getAttribute("data-calweek")))));
      const x = this.shadowRoot.querySelector("[data-calweekx]");
      if (x) {
        x.addEventListener("click", (e) => e.target === x && wk(null));
        x.querySelector("[data-calweekclose]").addEventListener("click", () => wk(null));
      }
      this._fitCal();
    }
    const home = this.shadowRoot.querySelector("[data-home]");
    if (home) home.addEventListener("click", () => this._openPage(isRobot ? "house" : null));
    const wrap = this.shadowRoot.querySelector(".wrap");
    if (wrap) wrap.addEventListener("pointerdown", () => { this._armReturn(); if (this._wishFree()) this._wishKeep(); });
    this.shadowRoot.querySelectorAll("[data-nav]").forEach((b) =>
      b.addEventListener("click", () => {
        const btn = this._config.buttons[Number(b.getAttribute("data-nav"))];
        if (!btn) return;
        if (btn.popup === "shopping") {
          this._shopOpen = true;
          this._render();
          const inp = this.shadowRoot.getElementById("shopinput");
          if (inp && !matchMedia("(pointer: coarse)").matches) inp.focus();
          return;
        }
        if (btn.page) return this._openPage(btn.page);
        if (!btn.path) return;
        history.pushState(null, "", btn.path);
        window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
      })
    );
    if (this._shopOpen) this._bindShopping(keepVal, keepFocus);
    this._bindMsg(msgFocus);
    if (msFocus) {
      const ms = this.shadowRoot.getElementById("msearch");
      if (ms) { ms.focus(); try { ms.setSelectionRange(msFocus[0], msFocus[1]); } catch (e) {} }
    }
    if (samePage) {
      if (kept.length) {
        const idx = new Map();
        this.shadowRoot.querySelectorAll("*").forEach((el) => {
          const k = scrollKey(el);
          const n = idx.get(k) || 0;
          idx.set(k, n + 1);
          const hit = kept.find((x) => x[0] === k && x[1] === n);
          if (hit) {
            el.scrollTop = hit[2];
            el.scrollLeft = hit[3];
          }
        });
      }
      if (Math.abs(window.scrollY - winY) > 2) window.scrollTo(0, winY);
    }
    this._renderedPage = this._page || null;
    if (!this._fitBound) { this._fitBound = true; window.addEventListener("resize", () => { if (this._glas() && (this._wasVid !== this._vid() || this._wasFon !== this._fon())) return this._render(); this._fitTop(); this._fitCal(); this._fitHome(); }); if (document.fonts) document.fonts.ready.then(() => { this._fitCal(); this._fitHome(); }); }
    this._wasVid = this._vid();
    this._wasFon = fon;
    this._fitHome();
    requestAnimationFrame(() => { this._fitTop(); this._fitHome(); });
    this.shadowRoot.querySelectorAll("[data-page]").forEach((b) => b.addEventListener("click", () => this._openPage(b.getAttribute("data-page"), false, b.getAttribute("data-at"))));
    if (is3d) this._bind3d();
    else if (this._h3) this._h3Close();
    this._h3Soon();
    if (isRobot) this._rmBind();
    else if (this._rb && this._rb.page) this._rb = null;
    if (isHouse || isEnergy || is3d || isRobot || (fon && !this._page)) this._bindHouse(); // v1.60: Energi bruger samme knapper (Monta start/stop)
    if (isMusic || (fon && this._fmOpen)) this._bindMusic();
    if (fon) this._fonBind();
    this.shadowRoot.querySelectorAll("[data-sk3d]").forEach((b) => b.addEventListener("click", () => { this._sk3Day = Number(b.getAttribute("data-sk3d")); this._render(); }));
    if (isYear) {
      const pick = (m) => { this._ySel = m; this._render(); };
      this.shadowRoot.querySelectorAll("[data-ymonth]").forEach((g) => {
        g.addEventListener("click", () => pick(Number(g.getAttribute("data-ymonth"))));
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(Number(g.getAttribute("data-ymonth"))); } });
      });
      const t = this.shadowRoot.querySelector("[data-ytoday]");
      if (t) t.addEventListener("click", () => pick(null));
    }
    this.shadowRoot.querySelectorAll("[data-pbar]").forEach((b) => {
      const go = () => { const t = Number(b.getAttribute("data-pbar")); this._pSel = this._pSel === t ? null : t; this._render(); };
      b.addEventListener("click", go);
      b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    if (pageP)
      this.shadowRoot.querySelectorAll("[data-cin]").forEach((b) =>
        b.addEventListener("click", () => ((this._ciCfg() || {}).wizard === false ? this._ciCheckIn(pageP.key) : this._ciOpen(pageP.key)))
      );
    if (pageP)
      this.shadowRoot.querySelectorAll("[data-cichores]").forEach((b) =>
        b.addEventListener("click", () => {
          this._ciOpen(pageP.key);
          const st = this._ciSteps(pageP.key);
          this._ciw.i = Math.max(0, st.indexOf("chores"));
          this._render();
        })
      );
    if (pageP) {
      this.shadowRoot.querySelectorAll("[data-cimood]").forEach((b) => b.addEventListener("click", () => { this._ciOpen(pageP.key); if (this._ciw) { this._ciw.i = 0; this._render(); } }));
      this.shadowRoot.querySelectorAll("[data-factnext]").forEach((b) => {
        const go = () => { this._factI = ((this._factI || 0) + 1) % 3; this._render(); };
        b.addEventListener("click", go);
        b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      });
      this.shadowRoot.querySelectorAll("[data-rwopen]").forEach((b) => b.addEventListener("click", () => { this._rwOpen = pageP.key; this._render(); }));
      const ov = this.shadowRoot.querySelector("[data-rwclose]");
      if (ov) {
        ov.addEventListener("click", (e) => { if (e.target === ov) { this._rwOpen = null; this._render(); } });
        ov.querySelector("[data-rwclosebtn]").addEventListener("click", () => { this._rwOpen = null; this._render(); });
      }
    }
    if (pageP) this.shadowRoot.querySelectorAll("[data-rw]").forEach((b) => b.addEventListener("click", () => this._ciRedeem(pageP.key, Number(b.getAttribute("data-rw")))));
    if (this._ciw) this._bindCiWizard();
    if (pageP) this.shadowRoot.querySelectorAll(".cicard [data-ci]").forEach((b) => b.addEventListener("click", () => this._ciToggle(pageP.key, b.getAttribute("data-ci"))));
    const me = fonOwn ? this._me() : null;
    this._bindChores(pageP ? pageP.key : me && this._chCfg() && this._chIdOf(me.key) != null ? me.key : null);
    if (this._confirm) this._bindConfirm();
    this._bindAdmin();
    this._kbAfterRender();
  }

  _bindShopping(keepVal, keepFocus) {
    const root = this.shadowRoot;
    const rer = () => this._render();
    const close = () => {
      this._wishLock();
      this._shopOpen = false;
      this._shopView = "list";
      rer();
    };
    const q = (sel) => root.querySelector(sel);
    const all = (sel, fn) => root.querySelectorAll(sel).forEach(fn);
    const inp = root.getElementById("shopinput");
    if (inp) {
      inp.value = this._shopDraft || "";
      inp.addEventListener("input", () => {
        this._shopDraft = inp.value;
        if (this._shopView === "add" && this._shopCat == null) rer();
      });
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          this._submitDraft("need");
        }
      });
      if (keepFocus) inp.focus();
    }
    if (q("[data-close]")) q("[data-close]").addEventListener("click", close);
    q("[data-close-overlay]").addEventListener("click", (ev) => {
      if (ev.target === ev.currentTarget) close();
    });
    if (q("[data-shop-add]"))
      q("[data-shop-add]").addEventListener("click", () => {
        this._shopView = "add";
        this._shopCat = null;
        rer();
      });
    if (q("[data-close-add]"))
      q("[data-close-add]").addEventListener("click", () => {
        this._shopView = "list";
        rer();
      });
    if (q("[data-draft-clear]"))
      q("[data-draft-clear]").addEventListener("click", () => {
        this._shopDraft = "";
        rer();
      });
    all("[data-cat]", (b) => b.addEventListener("click", () => { this._shopCat = Number(b.getAttribute("data-cat")); rer(); }));
    if (q("[data-cat-back]")) q("[data-cat-back]").addEventListener("click", () => { this._shopCat = null; rer(); });
    all("[data-pick]", (b) =>
      b.addEventListener("click", () => {
        const v = b.getAttribute("data-pick");
        const list = this._splitDraft(this._shopDraft);
        const i = list.findIndex((x) => x.toLowerCase() === v.toLowerCase());
        if (i >= 0) list.splice(i, 1);
        else list.push(v);
        this._shopDraft = list.join(", ");
        rer();
      })
    );
    all("[data-suggest]", (b) =>
      b.addEventListener("click", () => {
        const v = b.getAttribute("data-suggest");
        const list = this._splitDraft(this._shopDraft);
        const raw = (this._shopDraft || "").trim();
        if (raw && !raw.endsWith(",")) list.pop();
        if (!list.some((x) => x.toLowerCase() === v.toLowerCase())) list.push(v);
        this._shopDraft = list.join(", ") + ", ";
        rer();
        const i2 = root.getElementById("shopinput") || this.shadowRoot.getElementById("shopinput");
        if (i2) i2.focus();
      })
    );
    all("[data-submit]", (b) => b.addEventListener("click", () => this._submitDraft(b.getAttribute("data-submit"))));
    all("[data-uid]", (cb) =>
      cb.addEventListener("change", () =>
        this._shop("update_item", { item: cb.getAttribute("data-uid"), status: cb.checked ? "completed" : "needs_action" })
      )
    );
    const wishAsk = (txt, run) => this._wishAsk(txt, run);
    all("[data-wish-ok]", (b) =>
      b.addEventListener("click", () => wishAsk(`Køb «${b.getAttribute("data-wish-txt")}»?`, () => this._shop("update_item", { item: b.getAttribute("data-wish-ok"), rename: b.getAttribute("data-wish-txt") })))
    );
    all("[data-wish-no]", (b) => b.addEventListener("click", () => wishAsk("Sig nej tak til ønsket?", () => this._shop("remove_item", { item: b.getAttribute("data-wish-no") }))));
    if (q("[data-wish-lock]")) q("[data-wish-lock]").addEventListener("click", () => { this._wishLock(); rer(); });
    if (q("[data-clear-done]")) q("[data-clear-done]").addEventListener("click", () => this._shop("remove_completed_items", {}));
  }

  // v1.68: koden tastes én gang og gælder så for alle ønsker, til Indkøb lukkes, der trykkes "Lås", eller 2 min. uden berøring.
  _wishAsk(txt, run) {
    if (!this._config.adult_pin) return run();
    if (this._wishFree()) { this._wishKeep(); return run(); }
    this._confirm = { pin: true, confirm: txt, run: () => { this._wishKeep(); run(); this._render(); } };
    this._render();
  }

  _wishFree() {
    return !!this._wishT && Date.now() < this._wishT;
  }

  _wishKeep() {
    this._wishT = Date.now() + 120000;
    clearTimeout(this._wishTimer);
    this._wishTimer = setTimeout(() => { this._wishLock(); if (this._shopOpen) this._render(); }, 120000);
  }

  _wishLock() {
    this._wishT = 0;
    clearTimeout(this._wishTimer);
  }

  async _submitDraft(kind) {
    const list = this._splitDraft(this._shopDraft);
    if (!list.length) return;
    const wp = this._config.wish_prefix || "Ønske";
    const who = this._page && this._page !== "cal" ? this._person(this._page)?.name : null;
    for (const v of list) {
      if (kind === "wish") await this._shop("add_item", { item: `${wp}${who ? ` (${who})` : ""}: ${v}` });
      else await this._shopAdd(v);
    }
    this._shopDraft = "";
    this._shopCat = null;
    this._shopView = "list";
    this._render();
  }
}

// Skrift med tydelig forskel på I, l og 1 (også i fed). config font: classic giver den gamle Barlow/Saira.
(() => {
  if (document.getElementById("ft-font")) return;
  const l = document.createElement("link");
  l.id = "ft-font";
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&display=swap";
  document.head.appendChild(l);
  // v1.49: tal og ur i Inter (almindeligt nul uden streg). Kun cifrene hentes; resten af teksten bliver i Atkinson.
  const d = document.createElement("link");
  d.id = "ft-font-digits";
  d.rel = "stylesheet";
  d.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&text=0123456789&display=swap";
  document.head.appendChild(d);
})();

// v1.49: lille QR-koder til Party-skærmen (byte-tilstand, fejlrettelse M, version 1-6). Linket sendes ikke til nogen ekstern tjeneste.
function ftQr(text) {
  const data = Array.from(new TextEncoder().encode(text));
  const ECC = [0, 10, 16, 26, 18, 24, 16], BLK = [0, 1, 1, 1, 2, 2, 4];
  const raw = (v) => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; } return r; };
  let ver = 1;
  for (; ver <= 6; ver++) if (Math.floor(raw(ver) / 8) - ECC[ver] * BLK[ver] >= data.length + 2) break;
  if (ver > 6) return null;
  const cap = Math.floor(raw(ver) / 8) - ECC[ver] * BLK[ver];
  const bits = [];
  const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
  put(4, 4); put(data.length, 8); data.forEach((b) => put(b, 8));
  put(0, Math.min(4, cap * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const cw = [];
  for (let i = 0; i < bits.length; i += 8) cw.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  for (let p = 0xec; cw.length < cap; p ^= 0xec ^ 0x11) cw.push(p);
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; };
  const deg = ECC[ver], div = new Array(deg).fill(0);
  div[deg - 1] = 1;
  for (let i = 0, root = 1; i < deg; i++) { for (let j = 0; j < deg; j++) { div[j] = mul(div[j], root); if (j + 1 < deg) div[j] ^= div[j + 1]; } root = mul(root, 2); }
  const rem = (d) => { const r = new Array(deg).fill(0); for (const b of d) { const f = b ^ r.shift(); r.push(0); for (let i = 0; i < deg; i++) r[i] ^= mul(div[i], f); } return r; };
  const nb = BLK[ver], rawCw = Math.floor(raw(ver) / 8), nShort = nb - (rawCw % nb), shortLen = Math.floor(rawCw / nb);
  const blocks = [];
  for (let i = 0, k = 0; i < nb; i++) {
    const dat = cw.slice(k, k + shortLen - deg + (i < nShort ? 0 : 1));
    k += dat.length;
    const e = rem(dat);
    if (i < nShort) dat.push(0);
    blocks.push(dat.concat(e));
  }
  const all = [];
  for (let i = 0; i < blocks[0].length; i++) for (let j = 0; j < nb; j++) if (i !== shortLen - deg || j >= nShort) all.push(blocks[j][i]);
  const size = ver * 4 + 17;
  const m = Array.from({ length: size }, () => new Array(size).fill(false));
  const fn = Array.from({ length: size }, () => new Array(size).fill(false));
  const set = (x, y, v) => { m[y][x] = v; fn[y][x] = true; };
  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]])
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy));
      if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, d !== 2 && d !== 4);
    }
  if (ver >= 2) {
    const p = [6, size - 7];
    for (const ax of p) for (const ay of p) {
      if ((ax === 6 && ay === 6) || (ax === 6 && ay === size - 7) || (ax === size - 7 && ay === 6)) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
  }
  const fmt = (mask) => {
    const d = (0 << 3) | mask; let r = d;
    for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((d << 10) | r) ^ 0x5412, bit = (i) => ((b >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
    set(8, size - 8, true);
  };
  fmt(0);
  let i = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let v = 0; v < size; v++) for (let j = 0; j < 2; j++) {
      const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - v : v;
      if (!fn[y][x] && i < all.length * 8) { m[y][x] = ((all[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
    }
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && (x + y) % 2 === 0) m[y][x] = !m[y][x];
  return m;
}

function ftQrSvg(text) {
  const m = ftQr(text);
  if (!m) return `<div class="pmsg">Linket er for langt til QR-koden.</div>`;
  const n = m.length;
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) d += `M${x + 4} ${y + 4}h1v1h-1z`;
  return `<svg viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="QR-kode"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}

const STYLE = `
:host { display:block; }
* { box-sizing:border-box; }
.wrap {
  --bg:#f3efe8; --card:#fffdf9; --line:#e6e0d6; --text:#1d1b18; --muted:#8a8378; --soft:#f6f1e7;
  --accent:#e7b94c; --accentbg:#fbf0d3; --hfont:Inter,'Atkinson Hyperlegible Next','Saira Condensed',system-ui,sans-serif; --bfont:Inter,'Atkinson Hyperlegible Next',Barlow,system-ui,sans-serif;
  background:var(--bg); color:var(--text); font-family:var(--bfont);
  height:100vh; display:flex; flex-direction:column; padding:18px 18px 18px 22px; gap:16px; overflow:hidden;
}
.wrap.classic { --hfont:'Saira Condensed','Arial Narrow',sans-serif; --bfont:Barlow,system-ui,sans-serif; }
.wrap.dark { --bg:#141311; --card:#1f1d1a; --line:#2e2b27; --text:#efeae2; --muted:#9a9286; --soft:#26231f; --accentbg:#3a321f; }
header { display:flex; align-items:center; gap:22px; }
.clock { font-family:var(--hfont); font-weight:800; font-size:64px; line-height:1; letter-spacing:-0.01em; }
.date { font-family:var(--hfont); font-weight:700; font-size:22px; line-height:1.1; display:flex; flex-direction:column; }
.date span { font-family:var(--bfont); font-weight:500; font-size:14px; color:var(--muted); }
.banner { flex:1; display:flex; align-items:center; justify-content:center; gap:12px; font-family:var(--hfont); font-weight:700; font-size:24px; }
.banner ha-icon { --mdc-icon-size:34px; color:var(--accent); }
.banner.quiet { color:var(--muted); font-size:22px; }
.clock.small { font-size:44px; margin-left:auto; }
.back { display:flex; align-items:center; gap:4px; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:10px 16px 10px 10px; font:600 16px var(--bfont); color:var(--text); cursor:pointer; }
.date .hello { font-family:var(--hfont); font-weight:800; font-size:34px; line-height:1; }
.date .hello + span { margin-top:4px; }
.tag { font-size:11px; font-weight:600; background:var(--soft); color:var(--muted); border-radius:6px; padding:1px 6px; margin-left:6px; vertical-align:2px; }
.mylist { display:flex; flex-direction:column; gap:8px; overflow:auto; }
.myitem { display:grid; grid-template-columns:110px 1fr; gap:10px; padding:10px 12px; border-radius:12px; border-left:5px solid var(--pc);
  background:color-mix(in srgb, var(--pc) 10%, var(--card)); font-size:16px; }
.myitem.shared { border-left-color:var(--muted); background:var(--soft); }
.mytime { font-weight:600; }
.tbtns { display:flex; gap:12px; }
.tbtn { display:flex; flex-direction:column; align-items:center; gap:4px; background:none; border:0; color:var(--text); font:500 12px var(--bfont); cursor:pointer; }
main.calmain { display:block; }
.ptitle { font-family:var(--hfont); font-weight:800; font-size:36px; margin:0; }
.pills { margin-left:auto; display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end; }
.pill { display:flex; align-items:center; gap:6px; font:600 14px var(--bfont); padding:7px 12px; border-radius:999px; border:1px solid var(--line); background:var(--card); color:var(--text); cursor:pointer; }
.pill.on { background:var(--text); color:var(--card); border-color:var(--text); }
.dot { width:18px; height:18px; border-radius:50%; color:#fff; font-size:10px; display:inline-flex; align-items:center; justify-content:center; }
.mini { font:600 13px var(--bfont); padding:5px 10px; border-radius:10px; border:1px solid var(--line); background:var(--soft); color:var(--text); cursor:pointer; }
.cgrid { height:100%; overflow:auto; display:grid; grid-template-columns:repeat(3, 1fr); gap:14px; align-content:start; }
.cweek { background:var(--card); border:1px solid var(--line); border-radius:16px; padding:12px 14px; }
.cweek.now { border:2px solid var(--text); }
.cwh { margin-bottom:8px; } .cwh b { font-family:var(--hfont); font-size:20px; } .cwh span { color:var(--muted); font-size:13px; margin-left:6px; }
.cday { display:grid; grid-template-columns:54px 1fr; gap:6px; padding:6px 0; border-top:1px solid var(--line); }
.cday:first-of-type { border-top:0; }
.cday.today { background:var(--accentbg); border-radius:10px; padding:6px; }
.cdl { font-weight:600; font-size:13px; color:var(--muted); display:flex; flex-direction:column; } .cdl small { font-size:9px; letter-spacing:.08em; }
.cevs { display:flex; flex-direction:column; gap:3px; }
.cev { display:grid; grid-template-columns:86px 1fr auto; gap:6px; align-items:center; font-size:14px; }
.cev .ct { font-weight:600; font-size:12px; white-space:nowrap; }
.cev.special { background:var(--accentbg); border-radius:6px; padding:1px 4px; margin:0 -4px; font-weight:600; }
.cev.special ha-icon { --mdc-icon-size:14px; color:var(--accent); margin-right:4px; }
.cb { display:flex; gap:3px; } .cb .tag { margin:0; }
@media (max-width: 1100px) { .cgrid { grid-template-columns:repeat(2, 1fr); } }
@media (max-width: 700px) { .cgrid { grid-template-columns:1fr; } }
.mbtns { display:flex; gap:8px; align-items:center; }
.bdark { font:600 15px var(--bfont); padding:10px 16px; border-radius:12px; border:0; background:var(--text); color:var(--card); cursor:pointer; }
.soft { font:600 15px var(--bfont); padding:10px 16px; border-radius:12px; border:1px solid var(--line); background:var(--soft); color:var(--text); cursor:pointer; }
.addrow .soft { background:var(--soft); color:var(--text); border:1px solid var(--line); }
.big { flex:1; padding:16px; font-size:17px; }
.modal.addm { width:min(760px, 94vw); }
.catgrid { display:grid; grid-template-columns:repeat(5, 1fr); gap:8px; margin:4px 0 16px; }
.cat { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; min-height:84px; padding:10px 6px; border-radius:14px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 14px var(--bfont); text-align:center; cursor:pointer; }
.cat .ce { font-size:28px; line-height:1; }
.catitems { max-height:46vh; overflow:auto; margin-bottom:10px; padding-right:4px; }
.catitems .eyebrow { margin:10px 0 6px; }
.catitems .quick { margin-bottom:4px; }
.cathead { display:flex; align-items:center; gap:12px; margin:4px 0 10px; font-size:17px; }
.addbtns { display:flex; gap:10px; margin-top:8px; }
.foot { font-size:12px; color:var(--muted); margin-top:10px; }
.right { text-align:right; }
.pad { padding:8px 4px; }
.sitem.wish { cursor:default; gap:8px; }
.sitem.wish .wtxt2 { flex:1; } .sitem.wish small { color:var(--muted); }
.mini.ok { background:#2c9a5a; color:#fff; border-color:#2c9a5a; }
@media (max-width: 700px) { .catgrid { grid-template-columns:repeat(3, 1fr); } }
.tico { position:relative; display:block; }
.count { position:absolute; top:-4px; right:-4px; min-width:20px; height:20px; border-radius:10px; padding:0 5px; background:#d43c3c; color:#fff; font:700 12px var(--bfont); display:flex; align-items:center; justify-content:center; }
.overlay { position:fixed; inset:0; background:rgba(0,0,0,.35); display:flex; align-items:center; justify-content:center; z-index:10; }
.modal { width:min(620px, 92vw); max-height:86vh; overflow:auto; background:var(--card); color:var(--text); border-radius:20px; padding:20px 22px; box-shadow:0 20px 60px rgba(0,0,0,.25); }
.mhead { display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; }
.x { width:40px; height:40px; border-radius:50%; border:1px solid var(--line); background:var(--soft); color:var(--text); font-size:24px; line-height:1; cursor:pointer; }
.addrow { display:flex; gap:8px; margin-bottom:12px; }
.addrow input { flex:1; font:500 17px var(--bfont); padding:12px 14px; border-radius:12px; border:1px solid var(--line); background:var(--soft); color:var(--text); }
.addrow button { font:600 16px var(--bfont); padding:0 18px; border-radius:12px; border:0; background:var(--text); color:var(--card); cursor:pointer; }
.quick { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px; }
.qchip { font:500 14px var(--bfont); padding:7px 12px; border-radius:999px; border:1px solid var(--line); background:var(--card); color:var(--text); cursor:pointer; }
.qchip.on { background:var(--accentbg); border-color:var(--accent); }
.slist { display:flex; flex-direction:column; margin:6px 0 12px; }
.sitem { display:flex; align-items:center; gap:12px; padding:9px 4px; border-bottom:1px solid var(--line); font-size:17px; cursor:pointer; }
.sitem input { width:22px; height:22px; accent-color:#2c9a5a; }
.sitem.done span { text-decoration:line-through; color:var(--muted); }
.donehead { display:flex; justify-content:space-between; align-items:center; }
.link { background:none; border:0; color:var(--muted); font:600 12px var(--bfont); text-decoration:underline; cursor:pointer; text-transform:none; letter-spacing:0; }
.tbtn ha-icon { width:52px; height:52px; border-radius:50%; background:var(--card); border:1px solid var(--line); display:flex; align-items:center; justify-content:center; --mdc-icon-size:24px; }
main { flex:1; min-height:0; display:grid; grid-template-columns:1.15fr 1fr 1fr 72px; gap:16px; }
.col { display:flex; flex-direction:column; gap:16px; min-height:0; }
.card { background:var(--card); border:1px solid var(--line); border-radius:18px; padding:16px 18px; display:flex; flex-direction:column; min-height:0; }
.card.grow { flex:1; }
.chead { display:flex; align-items:baseline; justify-content:space-between; margin-bottom:10px; }
h2 { font-family:var(--hfont); font-weight:700; font-size:24px; margin:0; }
.sub { font-size:13px; color:var(--muted); }
.sub a { color:inherit; }
.presence { display:flex; align-items:center; gap:10px; padding:8px 12px; margin-bottom:10px; border-radius:12px; background:var(--soft); font-size:16px; }
.presence ha-icon { --mdc-icon-size:22px; color:var(--accent); }
.presence.away { color:var(--muted); }
.msg { flex-direction:row; gap:12px; align-items:center; background:var(--accentbg); border-color:transparent; padding:10px 14px; margin-bottom:12px; }
.msg ha-icon { color:var(--accent); }
.eyebrow { font-size:11px; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
.msgtxt { font-size:17px; font-weight:600; }
.msgedit { cursor:pointer; }
.msgadd { display:flex; align-items:center; gap:8px; width:100%; margin-bottom:12px; padding:10px 14px; border-radius:14px; border:1.5px dashed var(--line); background:transparent; color:var(--muted); font:600 15px var(--bfont); cursor:pointer; }
.msgadd ha-icon { --mdc-icon-size:18px; }
.msgmodal { width:min(640px, 92vw); }
.msgmodal textarea { width:100%; box-sizing:border-box; font:600 20px var(--bfont); padding:14px; border-radius:14px; border:1px solid var(--line); background:var(--soft); color:var(--text); resize:none; }
.msgcount { text-align:right; color:var(--muted); font-size:13px; margin:4px 2px 12px; }
.msgbtns { display:flex; gap:10px; align-items:center; }
.msgbtns > span { flex:1; }

.people { display:flex; flex-direction:column; gap:8px; overflow:auto; }
.prow { display:grid; grid-template-columns:96px 1fr; gap:10px; align-items:start; padding:8px 10px; border-radius:12px;
  background:color-mix(in srgb, var(--pc) 10%, var(--card)); border-left:5px solid var(--pc); }
.pname { font-family:var(--hfont); font-weight:700; font-size:19px; color:var(--pc); }
.pitems { display:flex; flex-wrap:wrap; gap:6px; }
.chip { background:var(--card); border:1px solid var(--line); border-radius:8px; padding:3px 8px; font-size:15px; }
.chip b { font-weight:600; }
.none { color:var(--muted); font-size:14px; padding-top:3px; }
.upcoming { overflow:auto; min-height:0; }
.week { font-size:11px; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin:10px 0 4px; }
.week:first-child { margin-top:0; }
.uitem { display:grid; grid-template-columns:58px 1fr auto auto; gap:8px; align-items:center; padding:6px 6px; border-bottom:1px solid var(--line); font-size:15px; }
.uitem.special { background:var(--accentbg); border-radius:8px; border-bottom-color:transparent; margin:2px 0; font-weight:600; }
.uitem.special ha-icon { --mdc-icon-size:16px; color:var(--accent); margin-right:6px; vertical-align:-2px; }
.uday { font-weight:600; font-size:14px; }
.utime { color:var(--muted); font-size:13px; white-space:nowrap; }
.ubadges { display:flex; gap:3px; }
.badge { width:20px; height:20px; border-radius:50%; background:var(--pc); color:#fff; font-size:11px; font-weight:700; display:flex; align-items:center; justify-content:center; }
.wnow { display:flex; align-items:center; gap:14px; }
.wicon { --mdc-icon-size:54px; }
.wtemp { font-family:var(--hfont); font-weight:800; font-size:54px; line-height:1; }
.wtxt { font-weight:600; font-size:17px; }
.wsub { color:var(--muted); font-size:13px; }
.wdays { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:14px; }
.wday { background:var(--soft); border-radius:12px; padding:8px; display:flex; flex-direction:column; align-items:center; gap:2px; font-size:13px; }
.wdn { font-weight:600; }
.empty { color:var(--muted); font-size:14px; }
.rail { display:flex; flex-direction:column; align-items:center; gap:14px; padding-top:4px; }
.pbtn { background:none; border:0; padding:0; display:flex; flex-direction:column; align-items:center; gap:3px; cursor:pointer; color:var(--text); font:500 12px var(--bfont); }
.circle { width:56px; height:56px; border-radius:50%; background:var(--pc); color:#fff; font-family:var(--hfont); font-weight:800; font-size:26px;
  display:flex; align-items:center; justify-content:center; border:3px solid transparent; transition:transform .15s; }
.pbtn.on .circle { border-color:var(--text); transform:scale(1.08); }
@media (max-width: 900px) {
  .wrap { height:auto; overflow:visible; }
  main { grid-template-columns:minmax(0, 1fr); }
  .rail { flex-direction:row; justify-content:center; order:-1; }
  header { flex-wrap:wrap; }
  .clock { font-size:44px; }
}
main.housemain { display:block; overflow:auto; }
.hsec { margin-bottom:16px; }
.hgrid { display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; }
.htile { display:flex; flex-direction:column; gap:12px; background:var(--soft); border:1px solid var(--line); border-radius:16px; padding:14px 16px; text-align:left; color:var(--text); font:inherit; }
.htile.toggle { cursor:pointer; }
.hrow { display:flex; align-items:center; gap:14px; cursor:pointer; }
.hico { width:48px; height:48px; flex:0 0 48px; border-radius:50%; background:var(--card); border:1px solid var(--line); display:flex; align-items:center; justify-content:center; --mdc-icon-size:26px; color:var(--muted); }
.htile.on .hico { background:var(--accentbg); border-color:var(--accent); color:var(--accent); }
.htile.on { background:color-mix(in srgb, var(--accent) 10%, var(--card)); border-color:color-mix(in srgb, var(--accent) 45%, var(--line)); }
.htile.off .hrow { opacity:.6; }
.htxt { flex:1; min-width:0; }
.hname { font-family:var(--hfont); font-weight:700; font-size:20px; line-height:1.1; }
.hstat { font-weight:600; font-size:15px; margin-top:2px; }
.hsub { color:var(--muted); font-size:13px; margin-top:2px; }
.hacts { display:flex; gap:8px; flex-wrap:wrap; }
.hbtn { flex:1; font:600 15px var(--bfont); padding:10px 12px; border-radius:12px; border:1px solid var(--line); background:var(--card); color:var(--text); cursor:pointer; }
.hbtn.go { background:var(--text); color:var(--card); border-color:var(--text); }
.sw { width:46px; height:26px; border-radius:13px; background:var(--line); position:relative; flex:0 0 46px; transition:background .15s; }
.sw::after { content:""; position:absolute; top:3px; left:3px; width:20px; height:20px; border-radius:50%; background:#fff; transition:left .15s; box-shadow:0 1px 3px rgba(0,0,0,.2); }
.sw.on { background:#2c9a5a; } .sw.on::after { left:23px; }
.bannerrow { flex:1; display:flex; align-items:center; justify-content:center; gap:18px; min-width:0; }
.bannerrow .banner { flex:0 1 auto; }
.wchip { display:flex; align-items:center; gap:10px; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:6px 14px 6px 6px; }
.wchip b { display:block; font-family:var(--hfont); font-size:18px; line-height:1.1; } .wchip span { font-size:13px; color:var(--muted); }
.wlogo { display:inline-flex; align-items:center; justify-content:center; width:18px; height:18px; border-radius:6px; color:#fff; --mdc-icon-size:12px; flex:0 0 auto; vertical-align:-3px; margin-right:6px; }
.wchip .wlogo { margin:0; border-radius:10px; }
.cev.waste .cn { font-weight:600; }
main.energymain { grid-template-columns:1.5fr 1fr; }
main.energymain .col { overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; } main.energymain .col > .card { flex-shrink:0; }
.pricecard { min-height:0; }
.ptop { display:flex; gap:24px; align-items:flex-end; margin-bottom:14px; }
.pbig { font-family:var(--hfont); font-weight:800; font-size:76px; line-height:.95; } .pbig small { font-size:22px; margin-left:6px; color:var(--muted); }
.pstats { display:flex; gap:12px; flex-wrap:wrap; flex:1; justify-content:flex-end; }
.pstat { background:var(--soft); border-radius:12px; padding:8px 12px; display:flex; flex-direction:column; gap:2px; }
.pstat span { font-size:12px; color:var(--muted); font-weight:600; } .pstat b { font-size:17px; } .pstat small { font-size:12px; color:var(--muted); font-weight:500; }
.pstat.good { background:color-mix(in srgb, #2c9a5a 14%, var(--card)); }
.muted { color:var(--muted); font-weight:600; }
.chart { flex:1; min-height:180px; display:flex; align-items:flex-end; gap:2px; padding:22px 0 22px; position:relative; }
.bar { flex:1; height:100%; display:flex; align-items:flex-end; position:relative; }
.bar i { display:block; width:100%; border-radius:4px 4px 0 0; }
.bar.past i { opacity:.35; }
.bar.now i { outline:2px solid var(--text); outline-offset:1px; }
.nowtag { position:absolute; top:-20px; left:50%; transform:translateX(-50%); font-size:11px; font-weight:700; background:var(--text); color:var(--card); border-radius:6px; padding:1px 5px; }
.bl { position:absolute; bottom:-20px; left:0; font-size:11px; color:var(--muted); white-space:nowrap; }
.pos { display:flex; align-items:center; gap:4px; font-weight:600; font-size:14px; color:var(--muted); --mdc-icon-size:18px; } .pos.home { color:#2c9a5a; }
.carbat { display:flex; gap:28px; }
.bigv { font-family:var(--hfont); font-weight:800; font-size:48px; line-height:1; } .bigv small { font-size:18px; margin-left:4px; color:var(--muted); }
.batbar { position:relative; height:12px; border-radius:6px; background:var(--soft); margin:12px 0 4px; }
.batbar i { position:absolute; inset:0 auto 0 0; border-radius:6px; background:#2c9a5a; }
.batbar b { position:absolute; top:-4px; width:3px; height:20px; background:var(--text); border-radius:2px; transform:translateX(-1px); }
.batsub { margin-bottom:10px; }
.facts { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.fact { display:flex; gap:10px; align-items:center; background:var(--soft); border-radius:12px; padding:8px 10px; --mdc-icon-size:22px; }
.fact ha-icon { color:var(--muted); } .fact span { display:block; font-size:12px; color:var(--muted); } .fact b { font-size:15px; }
.fact.warn { background:color-mix(in srgb, #d43c3c 14%, var(--card)); } .fact.warn ha-icon { color:#d43c3c; }
.hdiff { display:flex; flex-direction:column; margin-left:auto; text-align:right; }
.hdiff b { font-family:var(--hfont); font-weight:800; font-size:28px; line-height:1.1; }
.hdiff > span:last-child { font-size:12px; color:var(--muted); }
.hdiff.up b { color:#d43c3c; } .hdiff.down b { color:#2c9a5a; }
.charger { display:flex; align-items:center; gap:14px; }
.charger.on .hico { background:var(--accentbg); border-color:var(--accent); color:var(--accent); }
@media (max-width: 900px) { main.energymain { grid-template-columns:minmax(0, 1fr); } main.energymain .col { overflow:visible; } main.energymain .card.grow { flex:none; } .ptop { flex-direction:column; align-items:flex-start; } }
.usage .ustats { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:6px; }
.chart.usechart { min-height:90px; flex:0 0 110px; padding:8px 0 20px; }
.bar.use i { background:var(--val); opacity:.85; }
.uwrow { display:contents; }
.watercard .ustats { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:6px; }
.bl.end { left:auto; right:0; }
@media (min-width: 1400px) and (orientation: landscape) {
  .uwrow.two { display:grid; grid-template-columns:minmax(0,1.3fr) minmax(0,1fr); gap:16px; flex:none; }
  .wrap .uwrow.two > .card { display:flex; flex-direction:column; min-width:0; }
  .wrap .uwrow.two .chead { white-space:nowrap; }
  .wrap .uwrow.two .ustats { gap:8px; justify-content:space-between; flex-wrap:nowrap; }
  .wrap .uwrow.two .pstat span { font-size:13px; white-space:nowrap; } .wrap .uwrow.two .pstat b { font-size:16px; white-space:nowrap; }
}
.bar.water i, .wrap.glas .chart.usechart.waterchart .bar i { background:#2a9db0; opacity:.9; }
.cmodal { width:min(480px, 92vw); } .ctext { font-size:19px; font-weight:600; line-height:1.35; margin-bottom:16px; }
@media (max-width: 1100px) { .hgrid { grid-template-columns:repeat(2, 1fr); } }
@media (max-width: 700px) { .hgrid { grid-template-columns:1fr; } }

/* ---------- v1.9: dag (lys) og aften (mørk) ---------- */
.wrap {
  --bg:#e8edf2; --card:#ffffff; --card2:#f7f9fb; --line:#d7dfe8; --text:#132130; --muted:#627487; --soft:#eef3f7;
  --accent:#d99a1e; --accentbg:#fbf1dc; --val:#1d64c4; --shadow:0 1px 2px rgba(19,33,48,.06), 0 6px 18px rgba(19,33,48,.05);
  background:var(--bg); padding:16px 16px 14px 18px; gap:14px;
}
.wrap.dark {
  --bg:#0b1520; --card:#142434; --card2:#112030; --line:#22384d; --text:#e9f0f7; --muted:#8aa0b5; --soft:#1a2e42;
  --accent:#f0b443; --accentbg:#2e2a1d; --val:#72b6ff; --shadow:none;
  background:radial-gradient(1200px 600px at 20% -10%, #15283b 0%, #0b1520 60%);
}
.card { background:linear-gradient(180deg, var(--card) 0%, var(--card2) 100%); border:1px solid var(--line); border-radius:20px; box-shadow:var(--shadow); }
.wrap.dark .card { border-color:#20364a; }
h2 { font-size:22px; letter-spacing:.005em; }
header.top { background:linear-gradient(180deg, var(--card) 0%, var(--card2) 100%); border:1px solid var(--line); border-radius:22px; padding:10px 14px 10px 22px; box-shadow:var(--shadow); gap:20px; }
header.top .clock { font-size:60px; font-variant-numeric:tabular-nums; }
header.top .date { padding-left:18px; border-left:1px solid var(--line); }
.banner { font-size:22px; }
.banner ha-icon { color:var(--accent); }
.tquick { display:flex; gap:10px; margin-left:auto; }
.qchip-top { display:flex; align-items:center; gap:10px; background:var(--soft); border:1px solid var(--line); border-radius:16px; padding:8px 14px 8px 10px; color:var(--text); cursor:pointer; font:inherit; text-align:left; --mdc-icon-size:28px; }
.qchip-top ha-icon { color:var(--val); }
.qchip-top b { display:block; font-family:var(--hfont); font-weight:800; font-size:24px; line-height:1; color:var(--val); }
.qchip-top span { font-size:13px; color:var(--muted); }
.wchip { background:var(--soft); border-radius:16px; padding:6px 16px 6px 6px; gap:12px; }
.wchip b { font-size:19px; }
.wimg { display:inline-block; border-radius:8px; vertical-align:-4px; margin-right:6px; flex:0 0 auto; }
.wchip .wimg { margin:0; border-radius:11px; }
.dock { display:flex; gap:12px; }
.dbtn { flex:1; display:flex; align-items:center; justify-content:center; gap:10px; min-height:60px; border-radius:18px; border:1px solid var(--line);
  background:linear-gradient(180deg, var(--card) 0%, var(--card2) 100%); color:var(--text); font:700 19px var(--hfont); letter-spacing:.01em; cursor:pointer; box-shadow:var(--shadow); }
.dbtn ha-icon { --mdc-icon-size:28px; color:var(--val); }
.dbtn:active { transform:scale(.98); }
.dbtn:focus-visible, .qchip-top:focus-visible, .mini-price:focus-visible, .pbtn:focus-visible { outline:3px solid var(--val); outline-offset:2px; }
.prow { background:color-mix(in srgb, var(--pc) 9%, var(--card)); border-left-width:6px; }
.wrap.dark .prow { background:color-mix(in srgb, var(--pc) 16%, var(--card)); }
.wrap.dark .chip { background:var(--card2); }
.pname { font-size:20px; }
.wrap.dark .pname { color:color-mix(in srgb, var(--pc) 65%, #fff); }
.msg { background:var(--accentbg); border:1px solid color-mix(in srgb, var(--accent) 35%, transparent); }
.uitem { border-bottom-color:var(--line); }
.uitem.special, .cev.special { background:var(--accentbg); }
.wtemp { color:var(--text); }
.wicon { color:var(--accent); }
.wday { background:var(--soft); }
.wday ha-icon { color:var(--val); }
.mini-price { display:flex; flex-direction:column; flex:1; text-align:left; font:inherit; color:var(--text); cursor:pointer; min-height:0; }
.mini-price .sub { color:var(--val); font-weight:600; }
.mp-row { display:flex; align-items:flex-end; justify-content:space-between; gap:12px; }
.pbig.sm { font-size:54px; } .pbig.sm small { font-size:15px; }
.mp-cheap { font-size:12px; color:var(--muted); text-align:right; } .mp-cheap b { display:block; font-size:15px; color:var(--text); }
.chart.minichart { min-height:70px; padding:10px 0 0; gap:2px; }
.chart.minichart .bar.now i { outline-width:2px; }
.htile { background:var(--soft); border-color:var(--line); }
.hico { background:var(--card); }
.fact, .pstat { background:var(--soft); }
.bigv, .pbig { font-variant-numeric:tabular-nums; }
.bigv { color:var(--val); }
.back { background:var(--card); border-color:var(--line); box-shadow:var(--shadow); }
.circle { box-shadow:0 2px 8px color-mix(in srgb, var(--pc) 40%, transparent); }
.cweek { background:linear-gradient(180deg, var(--card) 0%, var(--card2) 100%); border-radius:18px; box-shadow:var(--shadow); }
.cweek.now { border-color:var(--val); }
.pill.on { background:var(--val); border-color:var(--val); color:#fff; }
.modal { background:var(--card); border:1px solid var(--line); }
@media (max-width: 900px) { .dock { flex-wrap:wrap; } .dbtn { flex:1 1 40%; } header.top .date { border:0; padding:0; } .tquick { margin-left:0; } }
@media (max-width: 600px) {
  header.top { display:grid; grid-template-columns:auto 1fr; gap:6px 14px; padding:12px 14px; align-items:center; }
  header.top .clock { font-size:46px; }
  header.top .bannerrow { grid-column:1 / -1; grid-row:2; flex-direction:column; align-items:stretch; gap:8px; }
  header.top .bannerrow .banner { justify-content:flex-start; font-size:18px; }
  header.top .wchip { width:100%; box-sizing:border-box; }
  header.top .tquick { grid-column:1 / -1; grid-row:3; }
}
@media (prefers-reduced-motion: reduce) { * { transition:none !important; } }
/* Musik */
main.musicmain { grid-template-columns:minmax(0,1.25fr) minmax(0,1fr); }
main.musicmain > * { min-width:0; }
main.yearmain { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr); }
/* Dagens citat */
.quote { display:flex; gap:12px; align-items:flex-start; padding:10px 14px; margin-bottom:12px; border-radius:14px; background:var(--soft); }
.quote ha-icon { color:var(--muted); --mdc-icon-size:22px; flex:none; margin-top:2px; }
.qtxt { font-family:var(--hfont); font-size:19px; font-weight:500; line-height:1.25; }
.banner.bquote { font-size:20px; line-height:1.2; color:var(--text); font-weight:500; text-align:left; gap:10px; }
.banner.bquote ha-icon { color:var(--muted); flex:none; }
/* Fødselsdag */
.banner.bday { gap:12px; }
.banner.bday .bage { display:block; font-family:var(--bfont); font-size:14px; font-weight:600; color:var(--muted); }
.dkflag { width:34px; height:26px; border-radius:3px; flex:none; box-shadow:0 1px 3px rgba(0,0,0,.2); }
/* Arbejde */
.workcard { flex:none; padding:12px 14px; }
.workcard .chead { margin-bottom:6px; }
.wkgrid { display:grid; grid-template-columns:auto repeat(var(--n), minmax(0,1fr)); gap:4px; align-items:stretch; }
.wkh { text-align:center; font-size:12px; font-weight:600; color:var(--muted); }
.wkh.cur { color:var(--text); }
.wkname { font-family:var(--hfont); font-weight:600; font-size:17px; align-self:center; padding-right:6px; }
.wkc { border-radius:8px; background:var(--soft); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:4px 1px; min-height:52px; font-size:11px; line-height:1.15; }
.wkc ha-icon { --mdc-icon-size:18px; }
.wkc small { font-size:10.5px; font-weight:600; white-space:nowrap; }
.wkc.off { color:var(--muted); font-size:11px; }
.wkc.day ha-icon { color:#e0a21b; } .wkc.eve ha-icon { color:#e0662b; } .wkc.night { background:color-mix(in srgb, #3b4a8c 18%, var(--soft)); } .wkc.night ha-icon { color:#5b6fd0; }
.wkc.cur { outline:2px solid var(--line); }
/* Tjek ind-guide */
.modal.ciwiz { width:min(760px, 94vw); max-height:92vh; display:flex; flex-direction:column; padding:18px 22px; border-top:6px solid var(--pc); }
.cwtop { display:flex; align-items:center; gap:12px; color:var(--muted); font-size:13px; font-weight:600; }
.cwdots { display:flex; gap:6px; flex:1; }
.cwdots i { height:6px; flex:1; border-radius:3px; background:var(--line); }
.cwdots i.past { background:color-mix(in srgb, var(--pc) 55%, var(--line)); } .cwdots i.cur { background:var(--pc); }
.cwx { background:none; border:0; color:var(--muted); cursor:pointer; padding:4px; }
.cwbody { flex:1; overflow:auto; padding:10px 0 4px; }
.cwbody h2 { font-family:var(--hfont); font-size:30px; margin:6px 0 14px; }
.cwq { margin-bottom:16px; }
.cwql { font-weight:600; font-size:17px; margin-bottom:8px; } .cwql small { color:var(--muted); font-weight:500; }
.cwopts { display:flex; gap:8px; }
.cwopt { flex:1; display:flex; flex-direction:column; align-items:center; gap:4px; padding:10px 4px; border-radius:14px; border:2px solid var(--line); background:var(--soft); color:var(--text); font:600 13px var(--bfont); cursor:pointer; --mdc-icon-size:38px; }
.cwopt.on { border-color:var(--pc); background:color-mix(in srgb, var(--pc) 16%, var(--card)); }
.cwopt.on ha-icon { color:var(--pc); }
.cwhide { display:flex; gap:8px; align-items:center; font-size:15px; color:var(--muted); }
.cwhide input { width:20px; height:20px; }
.cwmsg, .cwquote { display:flex; gap:14px; align-items:flex-start; padding:18px; border-radius:16px; background:var(--accentbg); font-family:var(--hfont); font-size:26px; font-weight:600; line-height:1.2; }
.cwquote { background:var(--soft); margin-bottom:18px; }
.cwmsg ha-icon, .cwquote ha-icon { --mdc-icon-size:30px; color:var(--accent); flex:none; }
.cwtasks { display:flex; flex-direction:column; gap:8px; }
.cwtask { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:14px; background:var(--soft); border:2px solid transparent; }
.cwtask.seen { border-color:color-mix(in srgb, #2c9a5a 50%, transparent); } .cwtask.cant { border-color:color-mix(in srgb, #d64545 50%, transparent); }
.cwtask > ha-icon { --mdc-icon-size:26px; color:var(--muted); }
.cwtn { flex:1; display:flex; flex-direction:column; } .cwtn b { font-size:17px; } .cwtn small { color:var(--muted); }
.cwa { font:600 14px var(--bfont); padding:10px 14px; border-radius:12px; border:1px solid var(--line); background:var(--card); color:var(--text); cursor:pointer; }
.cwa.on { background:#2c9a5a; border-color:#2c9a5a; color:#fff; } .cwa.no.on { background:#d64545; border-color:#d64545; }
.cwquiz { display:flex; flex-direction:column; gap:8px; }
.cwqo { text-align:left; font:500 16px var(--bfont); padding:12px 14px; border-radius:12px; border:2px solid var(--line); background:var(--soft); color:var(--text); cursor:pointer; }
.cwqo.right { border-color:#2c9a5a; background:color-mix(in srgb, #2c9a5a 14%, var(--card)); }
.cwqo.wrong { border-color:#d64545; background:color-mix(in srgb, #d64545 12%, var(--card)); }
.cwqo:disabled { cursor:default; color:var(--text); }
.cwres { margin-top:10px; font-weight:600; }
.cwdone { text-align:center; padding:10px 0; }
.cwdone > ha-icon { --mdc-icon-size:64px; color:var(--pc); }
.cwstats { display:flex; gap:12px; justify-content:center; margin:8px 0 14px; }
.cwstats div { flex:1; max-width:180px; background:var(--soft); border-radius:14px; padding:12px; display:flex; flex-direction:column; }
.cwstats b { font-family:var(--hfont); font-size:40px; line-height:1; } .cwstats b small { font-size:18px; color:var(--muted); } .cwstats span { color:var(--muted); font-size:13px; margin-top:4px; }
.cwnext { font-weight:600; font-size:17px; }
.cwnav { display:flex; gap:10px; align-items:center; padding-top:12px; border-top:1px solid var(--line); }
.cwnav span { flex:1; } .cwnav .big { flex:0 0 auto; min-width:150px; display:flex; align-items:center; justify-content:center; gap:6px; }
.small { font-size:14px; color:var(--muted); margin-bottom:10px; }
.cwre { align-self:flex-start; margin:-4px 0 10px; }
.col > .cicard:not(.grow), .col > .rwcard { flex:0 0 auto; }
.col:has(> .rwcard) { overflow-y:auto; scrollbar-width:none; }
.cichores { display:flex; align-items:center; gap:10px; width:100%; padding:10px 12px; margin-bottom:10px; border-radius:14px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 16px var(--bfont); cursor:pointer; }
.cichores span { flex:1; text-align:left; } .cichores b { color:var(--muted); font-size:14px; }
/* Belønninger */

.rwcard .chead .sub { display:flex; align-items:center; gap:4px; font-weight:700; color:var(--text); }
.rwrow { display:flex; align-items:center; gap:10px; padding:7px 0; border-top:1px solid var(--line); }
.rwrow > ha-icon { --mdc-icon-size:24px; color:var(--muted); } .rwrow.ok > ha-icon { color:var(--pc, var(--accent)); }
.rwtxt { flex:1; min-width:0; } .rwtxt b { font-size:15px; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.rwbar { height:6px; border-radius:3px; background:var(--soft); margin-top:4px; overflow:hidden; } .rwbar i { display:block; height:100%; background:var(--accent); border-radius:3px; }
.rwpts { font-size:13px; color:var(--muted); font-weight:600; white-space:nowrap; }
.rwbtn { font:700 13px var(--bfont); padding:8px 12px; border-radius:10px; border:0; background:var(--pc, var(--accent)); color:#fff; cursor:pointer; white-space:nowrap; }
.rwshared { display:flex; gap:10px; align-items:center; padding:10px 12px; border-radius:12px; background:var(--soft); margin-bottom:6px; }
.rwshared.ok { background:var(--accentbg); } .rwshared ha-icon { --mdc-icon-size:26px; color:var(--accent); }
.rwshared div { display:flex; flex-direction:column; } .rwshared small { color:var(--muted); }
/* Tjek ind-status på forsiden */
.cist { display:inline-flex; align-items:center; gap:3px; font:600 12px var(--bfont); color:#2c9a5a; margin-left:6px; --mdc-icon-size:16px; }
.cist.no { color:var(--muted); } .cist.mood { color:var(--text); } .cist.cant { color:#d64545; }
/* Komme/gå */
.kgpill { display:flex; align-items:center; gap:10px; padding:9px 12px; border-radius:12px; background:var(--soft); margin-bottom:10px; font-weight:600; }
.kgpill ha-icon { --mdc-icon-size:22px; color:#2c9a5a; }
.kgpill.k8 ha-icon { color:var(--muted); } .kgpill.k1 ha-icon { color:#d64545; } .kgpill.k0 ha-icon { color:var(--muted); }
/* Skema */
.col > .skcard { flex:0 0 auto; }
.skrow { display:flex; align-items:center; gap:10px; padding:5px 8px; border-radius:8px; }
.skrow + .skrow { margin-top:2px; }
.skt { width:96px; flex:none; font-variant-numeric:tabular-nums; font-size:14px; color:var(--muted); font-weight:600; }
.skn { flex:1; font-weight:600; }
.skrow.cur { background:color-mix(in srgb, var(--pc, var(--accent)) 16%, transparent); }
.skrow.past { opacity:.45; }
.skrow.cancel .skn { text-decoration:line-through; color:var(--muted); }
.skwarn { display:flex; gap:6px; align-items:center; color:#d64545; font-size:13px; margin-bottom:6px; }
.chip.school { background:var(--soft); }
/* Vejr */
main.weathermain { grid-template-columns:minmax(0,1fr) minmax(0,1.6fr); }
.wclick { cursor:pointer; }
.wclick:focus-visible { outline:3px solid var(--accent); outline-offset:2px; }
.wclick .mini { pointer-events:none; }
.wbnow { display:flex; align-items:center; gap:18px; margin:6px 0 16px; }
.wbicon { --mdc-icon-size:96px; color:var(--accent); }
.wbtemp { font-family:var(--hfont); font-weight:700; font-size:96px; line-height:.9; }
.wbtxt { font-size:18px; color:var(--muted); margin-top:6px; }
.wfacts { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.wfact { background:var(--soft); border-radius:12px; padding:10px 12px; display:grid; grid-template-columns:auto 1fr; grid-template-rows:auto auto; column-gap:10px; align-items:center; }
.wfact ha-icon { grid-row:1 / 3; --mdc-icon-size:26px; color:var(--muted); }
.wfact span { font-size:12px; color:var(--muted); }
.wfact b { font-family:var(--hfont); font-size:22px; font-weight:600; }
.whours { position:relative; }
.whicons { position:relative; height:40px; }
.whi { position:absolute; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; font-size:11px; color:var(--muted); }
.whi ha-icon { --mdc-icon-size:22px; color:var(--text); }
.wchart { width:100%; height:165px; display:block; }
.wline { fill:none; stroke:var(--accent); stroke-width:3; vector-effect:non-scaling-stroke; stroke-linejoin:round; }
.wdot { fill:var(--card); stroke:var(--accent); stroke-width:2; vector-effect:non-scaling-stroke; }
.wpbar { fill:#4a90d9; opacity:.75; }
.wtl { font:600 15px var(--bfont); fill:var(--text); }
.whl { font:500 13px var(--bfont); fill:var(--muted); }
.wlegend { display:flex; gap:16px; font-size:12px; color:var(--muted); margin-top:6px; flex-wrap:wrap; }
.wlegend i { display:inline-block; width:12px; height:4px; border-radius:2px; margin-right:6px; vertical-align:middle; }
.wlegend .lt { background:var(--accent); } .wlegend .lp { background:#4a90d9; height:10px; }
.wweek { margin-top:16px; }
.wrow { display:grid; grid-template-columns:80px 30px 36px 1fr 36px 64px 64px; align-items:center; gap:8px; padding:4px 0; border-top:1px solid var(--line); }
.wrow:first-of-type { border-top:0; }
.wrow b { font-family:var(--hfont); font-size:18px; font-weight:600; }
.wrow ha-icon { --mdc-icon-size:24px; }
.wlo { color:var(--muted); text-align:right; } .whi2 { font-weight:700; }
.wrange { position:relative; height:8px; background:var(--soft); border-radius:4px; }
.wrange i { position:absolute; top:0; bottom:0; border-radius:4px; background:linear-gradient(90deg,#4a90d9,var(--accent)); }
.wpr { color:#4a90d9; font-size:13px; text-align:right; } .wws { color:var(--muted); font-size:13px; text-align:right; }
@media (max-width: 900px) { main.weathermain { grid-template-columns:minmax(0,1fr); } main.weathermain .col { overflow:visible; } .wrow { grid-template-columns:64px 26px 30px 1fr 30px 52px; } .wws { display:none; } .wbtemp { font-size:72px; } .wbicon { --mdc-icon-size:72px; } }
.ycard { align-items:center; justify-content:center; padding:10px; }
.ywheel { width:100%; height:100%; max-height:100%; display:block; }
.yseg { fill:var(--card); stroke:var(--line); stroke-width:2; }
.yseg.alt { fill:var(--soft); }
.ymg { cursor:pointer; outline:none; }
.ymg.cur .yseg { fill:var(--accentbg); }
.ymg.cur .ymon { fill:var(--text); }
.ymg:hover .yseg, .ymg:focus-visible .yseg { fill:color-mix(in srgb, var(--accent) 14%, var(--card)); }
.ymg.sel .yseg { fill:color-mix(in srgb, var(--accent) 28%, var(--card)); stroke:var(--accent); stroke-width:4; }
.ycnt { fill:var(--card); stroke:var(--accent); stroke-width:4; }
.ymg.sel .ycnt { fill:var(--accent); }
.ycntt { font:800 40px var(--hfont); fill:var(--text); pointer-events:none; }
.ymg.sel .ycntt { fill:#fff; }
.ynone { font:600 34px var(--bfont); fill:var(--muted); }
.ymon { font:700 20px var(--bfont); fill:var(--muted); letter-spacing:1px; }
.yitem { font:600 16px var(--bfont); fill:var(--text); pointer-events:none; }
.yitem.sug { fill:var(--muted); }
.yitem.more { fill:var(--muted); font-weight:500; }
.yarc { fill:none; stroke:#7fae6a; stroke-width:22; stroke-linecap:round; opacity:.45; }
.yarc.on { opacity:1; }
.yarc.sug { stroke-dasharray:10 8; }
.yarct { font:700 17px var(--bfont); fill:#fff; }
.yarct.off { fill:var(--muted); }
.yneedle { stroke:var(--text); stroke-width:4; }
.ydot { fill:var(--text); }
.ycore { fill:var(--card); stroke:var(--line); stroke-width:2; }
.ycm { font:800 52px var(--hfont); fill:var(--text); }
.ycw { font:500 22px var(--bfont); fill:var(--muted); }
.ydate { width:58px; flex:0 0 58px; font-weight:700; font-size:14px; }
.ylist { display:flex; flex-direction:column; overflow:auto; min-height:0; }
.yrow { display:flex; align-items:center; gap:10px; padding:8px 2px; border-bottom:1px solid var(--line); font-weight:600; }
.yrow .yname { flex:1; min-width:0; }
.yrow .yfreq { color:var(--muted); font-size:14px; font-weight:500; text-align:right; }
.yrow.sug .ywho { background:transparent !important; color:var(--muted); border:1.5px dashed var(--muted); }
.yrow.off { opacity:.45; }
.ysep { display:flex; align-items:center; gap:10px; margin:14px 2px 2px; color:var(--muted); font-size:13px; font-weight:600; }
.ysep::before, .ysep::after { content:""; flex:1; border-top:2px solid var(--line); }
.ywhos { display:flex; gap:3px; }
.ywho { min-width:24px; height:24px; padding:0 4px; box-sizing:border-box; border-radius:12px; color:#fff; font:700 12px var(--bfont); display:inline-flex; align-items:center; justify-content:center; }
.ywho.all { background:var(--soft); color:var(--muted); border:1px solid var(--line); }
.ylegend { margin-top:auto; padding-top:10px; font-size:13px; color:var(--muted); }
@media (max-width: 900px) { main.yearmain { grid-template-columns:minmax(0,1fr); } main.yearmain .col { overflow:visible; } main.yearmain .card.grow { flex:none; } }
.nowcard .now { display:flex; gap:22px; align-items:center; }
.cover { width:168px; height:168px; flex:0 0 168px; border-radius:18px; object-fit:cover; background:var(--soft); border:1px solid var(--line); }
.noimg { display:flex; align-items:center; justify-content:center; color:var(--muted); --mdc-icon-size:56px; }
.nowtxt { flex:1; min-width:0; }
.ntitle { font-family:var(--hfont); font-weight:800; font-size:34px; line-height:1.05; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
.nartist { color:var(--muted); font-size:17px; margin-top:6px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mctls { display:flex; align-items:center; gap:14px; margin-top:18px; }
.mctl { width:56px; height:56px; flex:0 0 56px; padding:0; border-radius:50%; border:1px solid var(--line); background:var(--soft); color:var(--text); display:flex; align-items:center; justify-content:center; cursor:pointer; --mdc-icon-size:30px; }
.mctl.mplay { width:72px; height:72px; flex:0 0 72px; background:var(--val); border-color:var(--val); color:#fff; --mdc-icon-size:40px; }
.spkgrid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:12px; }
.spk { min-width:0; }
.spkmaster { border:2px solid var(--val); border-radius:16px; padding:10px 16px 2px; margin-bottom:12px; background:var(--soft); }
.spkmaster .mlabel { display:flex; align-items:center; gap:8px; font-weight:700; --mdc-icon-size:20px; }
.spk { display:flex; flex-direction:column; gap:10px; background:var(--soft); border:1px solid var(--line); border-radius:16px; padding:12px 14px; }
.spk.sel { border:2px solid var(--val); background:color-mix(in srgb, var(--val) 8%, var(--card)); padding:11px 13px; }
.spk.ing { border-color:color-mix(in srgb, var(--val) 45%, var(--line)); }
.spk.off { opacity:.55; }
.spkhead { display:flex; align-items:center; gap:12px; background:none; border:0; padding:0; color:var(--text); font:inherit; text-align:left; cursor:pointer; min-width:0; }
.spkhead .htxt { display:flex; flex-direction:column; min-width:0; flex:1; }
.spkhead .hname { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.spkhead .hsub { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.hico.lit { background:color-mix(in srgb, var(--val) 15%, var(--card)); border-color:var(--val); color:var(--val); }
.volrow { display:flex; align-items:center; gap:10px; color:var(--muted); --mdc-icon-size:22px; }
.volnum { width:28px; text-align:right; font-weight:600; font-variant-numeric:tabular-nums; color:var(--text); }
.volrow input { flex:1; -webkit-appearance:none; appearance:none; height:8px; border-radius:4px; background:linear-gradient(90deg, var(--val) var(--v), var(--line) var(--v)); outline:none; margin:12px 0; }
.volrow input::-webkit-slider-thumb { -webkit-appearance:none; width:28px; height:28px; border-radius:50%; background:#fff; border:2px solid var(--val); box-shadow:0 1px 4px rgba(0,0,0,.25); cursor:pointer; }
.volrow input::-moz-range-thumb { width:26px; height:26px; border-radius:50%; background:#fff; border:2px solid var(--val); cursor:pointer; }
.volrow input:focus-visible { outline:3px solid var(--val); outline-offset:4px; }
.spktag { font-size:13px; font-weight:600; color:var(--val); padding:9px 0 3px; }
.hbtn.grp.on { background:color-mix(in srgb, var(--val) 12%, var(--card)); border-color:var(--val); color:var(--val); }
.plgrid { display:grid; grid-template-columns:repeat(4, 1fr); gap:12px; }
.msearch { display:flex; align-items:center; gap:8px; background:var(--soft); border:1px solid var(--line); border-radius:14px; padding:0 8px 0 12px; margin-bottom:14px; }
.msearch:focus-within { border-color:var(--val); }
.msearch ha-icon { color:var(--muted); --mdc-icon-size:22px; flex:0 0 auto; }
.msearch input { flex:1; min-width:0; background:none; border:0; outline:0; color:var(--text); font:500 17px/1.2 var(--bfont); padding:12px 0; }
.msearch input::-webkit-search-cancel-button { display:none; }
.msrow { display:flex; gap:10px; align-items:flex-start; margin-bottom:14px; }
.msrow .msearch { flex:1; min-width:0; margin-bottom:0; }
.mkind { display:flex; flex:0 0 auto; background:var(--soft); border:1px solid var(--line); border-radius:14px; padding:3px; }
.mkind button { font:600 15px var(--bfont); border:0; background:none; color:var(--muted); padding:9px 14px; border-radius:11px; cursor:pointer; }
.mkind button.on { background:var(--val); color:#fff; }
.mtlist { display:flex; flex-direction:column; gap:8px; }
.mtrow { display:flex; align-items:center; gap:12px; background:var(--soft); border:1px solid var(--line); border-radius:14px; padding:8px 10px; min-width:0; }
.mtimg { width:48px; height:48px; flex:0 0 48px; border-radius:8px; overflow:hidden; display:flex; align-items:center; justify-content:center; background:var(--line); color:var(--muted); }
.mtimg img { width:100%; height:100%; object-fit:cover; }
.mttxt { display:flex; flex-direction:column; min-width:0; flex:1; }
.mtname, .mtart { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mtname { font-weight:700; }
.mtart { color:var(--muted); font-size:13px; }
.mtbtn { display:flex; align-items:center; gap:6px; flex:0 0 auto; font:600 14px var(--bfont); padding:10px 12px; border-radius:12px; border:1px solid var(--line); background:var(--card); color:var(--text); cursor:pointer; --mdc-icon-size:20px; }
.mtnext { transition:background-color .25s, border-color .25s, color .25s; }
.mtic { display:grid; }
.mtic ha-icon { grid-area:1 / 1; transition:opacity .25s, transform .25s; }
.mtic ha-icon:last-child { opacity:0; transform:scale(.5); }
.mtnext.wait { border-color:var(--val); color:var(--val); background:color-mix(in srgb, var(--val) 14%, var(--card)); }
.mtnext.ok { border-color:#2c9a5a; background:#2c9a5a; color:#fff; }
.mtnext.ok .mtic ha-icon:first-child { opacity:0; transform:scale(.5); }
.mtnext.ok .mtic ha-icon:last-child { opacity:1; transform:none; }
.mtbtn.pri { background:var(--val); border-color:var(--val); color:#fff; padding:10px; }
@media (max-width: 600px) { .msrow { flex-direction:column; align-items:stretch; } .mtbtn:not(.pri) { font-size:0; gap:0; padding:10px; } }
.msclear { background:none; border:0; padding:6px; cursor:pointer; display:flex; border-radius:10px; }
.msclear:hover { background:var(--line); }
.pl { display:flex; flex-direction:column; gap:6px; background:none; border:0; padding:0; color:var(--text); font:600 14px/1.2 var(--bfont); text-align:left; cursor:pointer; min-width:0; }
.pl span { overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
.plimg { width:100%; aspect-ratio:1; border-radius:12px; object-fit:cover; background:var(--soft); border:1px solid var(--line); }
.pl:active .plimg, .mctl:active, .radio:active { transform:scale(.96); }
.rhead { margin-top:18px; }
.radios { display:flex; flex-wrap:wrap; gap:10px; }
.radio { display:flex; align-items:center; gap:8px; padding:12px 16px; border-radius:999px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 15px var(--bfont); cursor:pointer; --mdc-icon-size:20px; }
.radio ha-icon { color:var(--val); }
.radio.on { background:var(--val); border-color:var(--val); color:#fff; }
.radio.on ha-icon { color:#fff; }
.mctl:focus-visible, .pl:focus-visible, .radio:focus-visible, .spkhead:focus-visible { outline:3px solid var(--val); outline-offset:3px; }
@media (max-width: 1100px) { .plgrid { grid-template-columns:repeat(3, 1fr); } }
@media (max-width: 900px) { main.musicmain { grid-template-columns:minmax(0, 1fr); } .spkgrid { grid-template-columns:minmax(0, 1fr); } .plgrid { grid-template-columns:repeat(3, minmax(0, 1fr)); } .mctl { width:48px; height:48px; flex-basis:48px; } .mctl.mplay { width:60px; height:60px; flex-basis:60px; } .nowcard .now { gap:14px; } .chead .sub { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .cover { width:120px; height:120px; flex-basis:120px; } .ntitle { font-size:26px; } }
/* Tjek ind */
.star { display:inline-flex; align-items:center; gap:2px; margin-left:6px; padding:1px 7px 1px 4px; border-radius:999px; background:var(--accentbg); color:var(--text); font:700 14px var(--bfont); vertical-align:2px; --mdc-icon-size:15px; }
.star ha-icon { color:var(--accent); }
.cicard { min-height:0; }
.chcard { flex:1 1 0; min-height:150px; display:flex; flex-direction:column; }
.col > .mini-price { flex:0 0 230px; }
.chrow { display:flex; align-items:center; gap:10px; padding:6px 4px; border-bottom:1px solid var(--line); }
.chrow.late { background:repeating-linear-gradient(135deg, color-mix(in srgb, var(--accent) 14%, transparent) 0 10px, transparent 10px 20px); border-radius:10px; }
.chrow.busy { opacity:.5; }
.chico { position:relative; width:40px; height:40px; flex:0 0 40px; border-radius:50%; background:var(--soft); border:1px solid var(--line); display:flex; align-items:center; justify-content:center; color:var(--text); --mdc-icon-size:22px; }
.chlate { position:absolute; top:-4px; right:-4px; min-width:18px; height:18px; border-radius:9px; background:var(--text); color:var(--card); font:700 11px var(--bfont); display:flex; align-items:center; justify-content:center; }
.chfire { position:absolute; bottom:-4px; right:-6px; color:#e0662b; --mdc-icon-size:16px; }
.chname { flex:1; min-width:0; display:flex; flex-direction:column; }
.chname b { font-weight:700; font-size:17px; }
.chname small { color:var(--muted); font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.chrow.done .chname s { color:var(--muted); font-size:16px; }
.chrow.done .chico { background:transparent; border:none; color:#2c9a5a; }
.chby { font-weight:700; font-size:14px; }
.chrow.soon .chname { color:var(--muted); font-weight:600; }
.chday { color:var(--muted); font-size:14px; }
.chok { width:44px; height:44px; flex:0 0 44px; border-radius:12px; border:1px solid var(--line); background:var(--card); color:var(--text); display:flex; align-items:center; justify-content:center; cursor:pointer; --mdc-icon-size:22px; }
.chok:hover { background:var(--accentbg); }
.chday7 { display:flex; flex-direction:column; align-items:center; gap:2px; }
.chday7 i { width:14px; height:14px; border-radius:50%; border:2px solid var(--muted); box-sizing:border-box; opacity:.6; }
.chday7.on i { opacity:1; }
.chday7 small { font-size:10px; color:var(--muted); font-weight:600; }
.chweek { display:flex; align-items:flex-start; gap:8px; margin:2px 0 8px; }
.chweektxt { margin-left:auto; align-self:center; font-size:13px; color:var(--muted); font-weight:600; }
.chweektxt b { color:var(--text); }
.chtake { height:44px; padding:0 12px; border-radius:12px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:700 14px var(--bfont); cursor:pointer; white-space:nowrap; }
.chbar { display:flex; gap:3px; height:6px; margin:2px 0 6px; }
.chbar i { flex:1; border-radius:3px; }
.chbar i.rest { background:var(--line); }
.chhelpbtn { align-self:flex-start; background:none; border:none; padding:0 0 6px; color:var(--text); font:600 14px var(--bfont); cursor:pointer; }
.chhelp { display:flex; flex-wrap:wrap; gap:6px 14px; padding:6px 0 8px; font-size:14px; }
.chhelp > span { display:inline-flex; align-items:center; gap:6px; }
.chsub { margin-top:10px; padding:4px 2px; font:700 12px var(--bfont); color:var(--muted); letter-spacing:.5px; }
.chpick h2 { margin:0 0 14px; font:800 26px var(--hfont); }
.chpeople { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px; margin-bottom:14px; }
.chpeople button { display:flex; align-items:center; gap:10px; padding:12px; border-radius:14px; border:2px solid var(--pc); background:color-mix(in srgb, var(--pc) 10%, var(--card)); color:var(--text); font:700 18px var(--bfont); cursor:pointer; }
.chwho.big { width:36px; height:36px; flex-basis:36px; font-size:16px; }
.col > .cicard.grow { flex:1 1 0; }
.chlist { display:flex; flex-direction:column; gap:8px; overflow:auto; min-height:0; }
.chtask { display:flex; align-items:center; gap:12px; padding:8px 12px; border-radius:14px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 17px var(--bfont); text-align:left; cursor:pointer; }
.chtask small { display:block; font-weight:500; font-size:13px; color:var(--muted); }
.chtask small.now { color:var(--accent); font-weight:700; }
.chtask small.late { color:#d64545; font-weight:700; }
.chtask.busy .cibox { background:var(--accent); border-color:var(--accent); color:#fff; animation:cipop .5s ease-out; }
.chtask.busy .ciname { text-decoration:line-through; opacity:.6; }
.chtask:focus-visible { outline:3px solid var(--val); outline-offset:2px; }
.chwho { width:26px; height:26px; flex:0 0 26px; border-radius:50%; color:#fff; font:700 13px var(--bfont); display:flex; align-items:center; justify-content:center; }
@media (prefers-reduced-motion: reduce) { .chtask.busy .cibox { animation:none; } }
.cilist { display:flex; flex-direction:column; gap:8px; overflow:auto; }
.citask { display:flex; align-items:center; gap:12px; padding:8px 12px; border-radius:14px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 17px var(--bfont); text-align:left; cursor:pointer; }
.cibox { width:36px; height:36px; flex:0 0 36px; box-sizing:border-box; border-radius:10px; border:2px solid var(--line); background:var(--card); display:flex; align-items:center; justify-content:center; color:var(--muted); --mdc-icon-size:22px; }
.ciname { flex:1; min-width:0; }
.cipts { font-family:var(--hfont); font-weight:800; font-size:18px; color:var(--accent); }
.citask.on { background:color-mix(in srgb, var(--pc) 12%, var(--card)); border-color:color-mix(in srgb, var(--pc) 50%, var(--line)); }
.citask.on .cibox { background:var(--pc); border-color:var(--pc); color:#fff; }
.citask.on .ciname { opacity:.75; }
.citask.cheer .cibox { animation:cipop .5s ease-out; }
@keyframes cipop { 0% { transform:scale(.6); } 60% { transform:scale(1.25); } 100% { transform:scale(1); } }
@media (prefers-reduced-motion: reduce) { .citask.cheer .cibox { animation:none; } }
.citask:focus-visible { outline:3px solid var(--val); outline-offset:2px; }
.ciweek { margin-top:12px; padding-top:10px; border-top:1px solid var(--line); }
.ciwrow { display:flex; justify-content:space-between; align-items:baseline; font-weight:600; }
.ciwrow b { font-family:var(--hfont); font-size:28px; font-weight:800; color:var(--accent); }
.ciwrow small { font-size:16px; color:var(--muted); font-weight:600; }
.cibar { height:10px; border-radius:5px; background:var(--line); overflow:hidden; margin-top:6px; }
.cibar i { display:block; height:100%; background:var(--accent); border-radius:5px; }
.cigoal { margin-top:6px; font-weight:700; color:var(--accent); }
.cin { display:flex; align-items:center; gap:12px; width:100%; padding:12px; margin-bottom:10px; border-radius:14px; border:2px solid var(--pc); background:var(--pc); color:#fff; font:700 19px var(--bfont); text-align:left; cursor:pointer; }
.cin .cibox { background:rgba(255,255,255,.2); border-color:rgba(255,255,255,.5); color:#fff; }
.cin .cipts { color:#fff; }
.cin small { display:block; font-weight:500; font-size:13px; opacity:.9; }
.cin.done { background:color-mix(in srgb, var(--pc) 12%, var(--card)); color:var(--text); cursor:default; }
.cin.done .cibox { background:var(--pc); border-color:var(--pc); }
.cin.done .cipts { color:var(--accent); }
.cin.cheer .cibox { animation:cipop .5s ease-out; }
.cin:focus-visible { outline:3px solid var(--val); outline-offset:2px; }
.plate { display:inline-flex; align-items:center; margin-left:10px; padding:1px 8px 1px 18px; border:2px solid #1b1b1b; border-radius:5px; background:#fff linear-gradient(90deg, #2350a8 0 12px, transparent 12px); color:#1b1b1b; font:700 16px/1.25 var(--bfont); letter-spacing:.06em; vertical-align:3px; white-space:nowrap; }
.star.fire ha-icon { color:#e8572a; }
.pstars { display:flex; flex-wrap:wrap; align-items:center; gap:4px; margin-top:3px; }
.pstars .star { margin-left:0; vertical-align:0; font-size:13px; }
/* v1.30 personside som Stigs */
.hright { margin-left:auto; display:flex; align-items:center; gap:18px; }
.hright .clock.small { margin-left:0; }
.hci { display:flex; align-items:center; gap:10px; padding:10px 18px 10px 14px; border-radius:16px; border:1px solid color-mix(in srgb, #e0a81c 55%, var(--line)); background:color-mix(in srgb, #f2c14e 30%, var(--card)); color:var(--text); font:700 20px var(--hfont); cursor:pointer; text-align:left; }
.hci ha-icon { --mdc-icon-size:24px; }
.hci small { display:block; font:600 12px var(--bfont); color:var(--muted); }
.hci.done { background:color-mix(in srgb, var(--pc) 12%, var(--card)); border-color:color-mix(in srgb, var(--pc) 35%, var(--line)); }
.hci.done ha-icon { color:var(--pc); }
.hci:focus-visible { outline:3px solid var(--accent); outline-offset:2px; }
.col > .wsmall { flex:0 0 auto; }
.wsmall .wdays { margin-top:10px; }
.tbox { border:2px solid color-mix(in srgb, var(--pc) 45%, var(--line)); background:color-mix(in srgb, var(--pc) 7%, var(--card)); border-radius:14px; padding:10px 12px; margin-bottom:12px; flex:none; }
.tbhead { font:700 12px var(--bfont); letter-spacing:.06em; text-transform:uppercase; color:var(--pc); margin-bottom:8px; }
.tbox .kgpill { background:var(--card); margin-bottom:8px; }
.tbox .mylist { overflow:visible; gap:6px; }
.tbox .myitem { background:var(--card); padding:7px 10px; grid-template-columns:96px 1fr; }
.tbox .empty { padding:4px 0; }
.col > .card .msg, .tbox + .upcoming { flex-shrink:0; }
.sk3card { min-height:0; }
.sk3 { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:0; overflow:auto; min-height:0; }
.sk3c { padding:0 10px; min-width:0; }
.sk3c + .sk3c { border-left:1px solid var(--line); }
.sk3c:first-child { padding-left:0; }
.sk3h { font:700 17px var(--hfont); margin-bottom:6px; }
.sk3h.today { color:var(--pc); }
.sk3r { display:grid; grid-template-columns:38px minmax(0,1fr); gap:6px; padding:3px 4px; border-radius:6px; font-size:14px; line-height:1.25; }
.sk3r span { color:var(--muted); font-variant-numeric:tabular-nums; font-size:12.5px; padding-top:1px; }
.sk3r b { font-weight:600; overflow:hidden; text-overflow:ellipsis; }
.sk3r i { font-style:normal; font-size:11px; color:#b5651d; font-weight:600; }
.sk3r.cur { background:color-mix(in srgb, var(--pc) 16%, transparent); }
.sk3r.past { opacity:.45; }
.sk3r.cancel b { text-decoration:line-through; color:var(--muted); }
.sk3f { margin-top:6px; font-size:12.5px; color:var(--muted); font-weight:600; }
.col.pright { overflow-y:auto; scrollbar-width:none; }
.col.pright > .chcard { flex:0 0 auto; }
.col.pright > .chcard + .chcard { flex:1 1 auto; }
.chcard .cichores { margin:10px 0 0; }
.rwweek { display:grid; grid-template-columns:1fr auto; align-items:baseline; gap:4px 10px; margin-bottom:10px; }
.rwweek span { font-weight:600; } .rwweek b { font:800 22px var(--hfont); color:var(--accent); } .rwweek small { font-size:14px; color:var(--muted); }
.rwweek .cibar { grid-column:1 / -1; }
.col > .rwmini { flex:0 0 auto; }
.rwmini .chead .sub { display:flex; align-items:center; gap:4px; font-weight:700; color:var(--text); }
.rwopen { display:flex; align-items:center; gap:10px; width:100%; padding:10px 12px; border-radius:14px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 16px var(--bfont); cursor:pointer; text-align:left; }
.rwopen span { flex:1; } .rwopen.ok { border-color:color-mix(in srgb, var(--pc) 45%, var(--line)); background:color-mix(in srgb, var(--pc) 10%, var(--card)); }
.rwopen.ok > ha-icon:first-child { color:var(--pc); }
.modal.rwmodal { width:min(620px, 94vw); border-top:6px solid var(--pc); display:flex; flex-direction:column; gap:10px; }
.modal.rwmodal .rwcard { border:0; box-shadow:none; background:none; padding:0; }
.modal.rwmodal > .mini { align-self:flex-end; }
.col > .card.grow > .upcoming { flex:1 1 auto; }
.col > .sk3card { flex:1 1 auto; }
.ydone { flex:none; padding:5px 12px; border-radius:10px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 14px var(--bfont); cursor:pointer; }
.ydone.late { border-color:#d64545; color:#d64545; }
.ystat { flex:none; display:inline-flex; align-items:center; gap:3px; font-size:13px; font-weight:600; color:var(--muted); }
.ystat ha-icon { --mdc-icon-size:15px; } .ystat.ok { color:#2c9a5a; }

/* v1.31 billed-tjek ind, godt at vide, humør */
.ph { text-align:center; }
.pfaces { display:flex; justify-content:center; gap:14px; flex-wrap:wrap; margin:18px 0; }
.pface { width:104px; height:104px; border-radius:50%; border:3px solid var(--line); background:var(--soft); color:var(--muted); cursor:pointer; --mdc-icon-size:72px; display:flex; align-items:center; justify-content:center; }
.pface.on { border-color:var(--pc); background:color-mix(in srgb, var(--pc) 18%, var(--card)); color:var(--pc); transform:scale(1.06); }
.pgrid { display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:12px; margin-top:12px; }
.ptile { position:relative; display:flex; flex-direction:column; align-items:center; gap:6px; padding:16px 8px 12px; border-radius:18px; border:3px solid var(--line); background:var(--soft); color:var(--text); cursor:pointer; font:600 14px var(--bfont); --mdc-icon-size:64px; text-align:center; }
.ptile > ha-icon { color:var(--muted); }
.ptile small { color:var(--muted); font-size:12px; font-weight:500; }
.ptile.on { border-color:var(--pc); background:color-mix(in srgb, var(--pc) 14%, var(--card)); }
.ptile.on > ha-icon { color:var(--pc); }
.pstars { display:flex; gap:1px; --mdc-icon-size:18px; color:#e0a81c; }
.pcheck { position:absolute; top:8px; right:8px; width:34px; height:34px; border-radius:50%; background:var(--pc); color:#fff; display:flex; align-items:center; justify-content:center; --mdc-icon-size:22px; }
.phint { display:flex; justify-content:center; gap:6px; margin-top:12px; color:var(--muted); --mdc-icon-size:28px; }
.parrow { min-width:96px; --mdc-icon-size:34px; display:inline-flex; align-items:center; justify-content:center; }
.pdnum { display:flex; justify-content:center; gap:36px; margin-top:10px; }
.pdnum span { display:flex; align-items:center; gap:8px; font:800 44px var(--hfont); --mdc-icon-size:52px; }
.pdnum span:first-child ha-icon { color:#e07aa8; } .pdnum span:last-child ha-icon { color:#e0661c; }
.col > .fcard { flex:0 0 auto; cursor:pointer; }
.fbody { display:flex; gap:12px; align-items:flex-start; }
.fico { flex:none; width:44px; height:44px; border-radius:50%; background:color-mix(in srgb, #f2c14e 35%, var(--card)); display:flex; align-items:center; justify-content:center; --mdc-icon-size:24px; color:#a8740a; }
.fcat { font:700 12px var(--bfont); letter-spacing:.06em; text-transform:uppercase; color:var(--muted); }
.ftxt { font-size:17px; font-weight:500; line-height:1.35; margin-top:2px; }
.fdots { display:flex; gap:5px; margin-top:10px; } .fdots i { width:18px; height:5px; border-radius:3px; background:var(--line); } .fdots i.on { background:var(--accent); width:28px; }
.fcard:focus-visible { outline:3px solid var(--accent); outline-offset:2px; }
.moodbtn { display:flex; align-items:center; gap:10px; width:100%; padding:7px 10px; margin-bottom:8px; border-radius:12px; border:1px dashed color-mix(in srgb, var(--pc) 45%, var(--line)); background:var(--card); color:var(--text); font:600 15px var(--bfont); cursor:pointer; text-align:left; --mdc-icon-size:24px; }
.moodbtn ha-icon { color:var(--muted); }
.moodbtn.set { border-style:solid; } .moodbtn.set ha-icon { color:var(--pc); }
.moodwrap { display:flex; flex-direction:column; gap:4px; width:100%; }
.moodparts { display:flex; gap:14px; flex-wrap:wrap; }
.moodpart { display:flex; align-items:center; gap:6px; --mdc-icon-size:22px; }
.moodpart > span { display:flex; flex-direction:column; line-height:1.15; font-weight:700; }
.moodpart em { font-style:normal; font-size:11px; font-weight:600; color:var(--muted); }
.moodbtn small { display:block; font-size:11px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; color:var(--muted); }

/* v1.32 elpris: kronelinjer + valgt time */
.klines { position:absolute; left:0; right:0; top:22px; bottom:22px; pointer-events:none; }
.minichart .klines { top:10px; bottom:0; }
.klines b { position:absolute; left:0; right:0; height:0; border-top:1px dashed color-mix(in srgb, var(--muted) 45%, transparent); }
.chart > .bar { z-index:1; }
.pchart .bar { cursor:pointer; }
.pchart .bar.sel i { outline:2px solid var(--accent); outline-offset:1px; }
.pchart .bar:focus-visible { outline:2px solid var(--accent); }
.seltag { position:absolute; top:-22px; left:50%; transform:translateX(-50%); font-size:12px; font-weight:600; background:var(--text); color:var(--card); border-radius:7px; padding:2px 7px; white-space:nowrap; z-index:2; }
.seltag.l { left:0; transform:none; } .seltag.r { left:auto; right:0; transform:none; }

/* v1.33 kompakt vejr, ens klik, komme/gå-chips */
.wrow { display:flex; align-items:center; gap:16px; }
.wrow .wnow { flex:none; gap:10px; }
.wrow .wicon { --mdc-icon-size:46px; }
.wrow .wtemp { font-size:46px; }
.wrow .wdays { flex:1; margin-top:0; gap:6px; min-width:0; }
.wrow .wday { padding:6px 4px; }
.card.wclick { padding-top:14px; padding-bottom:14px; }
@media (max-width: 1100px) { .wrow { flex-wrap:wrap; } .wrow .wdays { flex-basis:100%; } }
.mini-price .chead { margin-bottom:2px; }
.mini-price .pbig.sm { font-size:44px; }
.chead:has(.kgchips) { align-items:center; }
.kgchips { display:flex; gap:6px; margin-left:10px; margin-right:auto; flex-wrap:wrap; }
.kgchip { display:inline-flex; align-items:center; gap:4px; padding:3px 9px 3px 3px; border-radius:999px; background:color-mix(in srgb, var(--c) 12%, var(--card)); font:700 14px var(--bfont); font-variant-numeric:tabular-nums; color:var(--text); --mdc-icon-size:17px; }
.kgchip b { width:22px; height:22px; border-radius:50%; background:var(--c); color:#fff; display:inline-flex; align-items:center; justify-content:center; font:800 13px var(--hfont); }
.kgchip.in ha-icon { color:#2c9a5a; } .kgchip.out ha-icon { color:var(--muted); } .kgchip.sick ha-icon { color:#d64545; } .kgchip.wait ha-icon { color:var(--muted); }


/* ---------- v1.39: kort med lys i toppen og mørkere kanter (style: flat slår fra) ---------- */
.wrap.glow {
  --bg:#dde6ee; --card:#ffffff; --card2:#edf2f7; --line:#cfdae5; --soft:rgba(255,255,255,.72); --softline:rgba(40,80,120,.10);
  --glowtop:#ffffff; --glowmid:#f6f9fc; --glowedge:#e0e8f0;
  --shadow:0 1px 0 rgba(255,255,255,.9) inset, 0 -1px 0 rgba(30,60,90,.04) inset, 0 10px 28px rgba(30,60,90,.09), 0 2px 6px rgba(30,60,90,.05);
  background:radial-gradient(1400px 700px at 50% -15%, #f4f8fb 0%, #dde6ee 55%, #d3dde7 100%);
}
.wrap.glow.dark {
  --bg:#07111a; --card:#163044; --card2:#0d1d2b; --line:rgba(120,175,225,.16); --soft:rgba(255,255,255,.045); --softline:rgba(255,255,255,.07);
  --glowtop:#1e3d55; --glowmid:#142c40; --glowedge:#0b1926;
  --shadow:0 1px 0 rgba(255,255,255,.07) inset, 0 -1px 0 rgba(0,0,0,.35) inset, 0 14px 36px rgba(0,0,0,.45);
  background:radial-gradient(1400px 760px at 50% -20%, #14293c 0%, #0a1824 55%, #060e16 100%);
}
.wrap.glow .card, .wrap.glow header.top, .wrap.glow .dbtn {
  background:
    radial-gradient(140% 95% at 50% 0%, var(--glowtop) 0%, var(--glowmid) 42%, var(--glowedge) 100%);
  border:1px solid var(--line);
  box-shadow:var(--shadow);
}
.wrap.glow.dark .card { border-color:var(--line); }
/* indre fliser: halvgennemsigtige, så kortets graduering skinner igennem */
.wrap.glow .tile, .wrap.glow .wday, .wrap.glow .qchip-top, .wrap.glow .chtake, .wrap.glow .mini, .wrap.glow .soft,
.wrap.glow .estat, .wrap.glow .hstat, .wrap.glow .pill, .wrap.glow .kv { background:var(--soft); border-color:var(--softline); }
.wrap.glow.dark .dbtn:hover, .wrap.glow.dark .card[role="button"]:hover { border-color:rgba(140,195,240,.3); }
.wrap.glow .modal { background:radial-gradient(140% 95% at 50% 0%, var(--glowtop) 0%, var(--glowmid) 45%, var(--glowedge) 100%); border:1px solid var(--line); box-shadow:var(--shadow); }
.wrap.glow h2 { letter-spacing:.01em; }
.wrap.glow .card.msg { background:radial-gradient(140% 120% at 50% 0%, color-mix(in srgb, var(--accentbg) 70%, #fff) 0%, var(--accentbg) 60%, color-mix(in srgb, var(--accentbg) 85%, var(--accent)) 100%); border-color:color-mix(in srgb, var(--accent) 35%, transparent); }
.wrap.glow.dark .card.msg { background:radial-gradient(140% 120% at 50% 0%, #4a3d1f 0%, #33291a 55%, #241d13 100%); border-color:rgba(240,180,67,.28); }
.wrap.glow.dark h2 { color:#f2f7fc; }

/* v1.40: info-aftaler, runde 3D-personknapper, playlist-rækker og smalle mobilskærme */
.infoic { --mdc-icon-size:1.05em; margin-right:5px; color:var(--val); vertical-align:-2px; }
.plsub { font:700 14px var(--bfont); color:var(--muted); margin:4px 0 8px; }
.plgrid + .plsub { margin-top:16px; }
.pbtn .circle { position:relative; border:0;
  background:linear-gradient(180deg, color-mix(in srgb, #fff 12%, var(--pc)), color-mix(in srgb, #000 12%, var(--pc)));
  box-shadow:inset 0 -3px 0 color-mix(in srgb, #000 22%, var(--pc)), 0 4px 10px rgba(0,0,0,.28);
  transition:transform .12s, box-shadow .12s; }
.pbtn:active .circle { transform:translateY(2px); box-shadow:inset 0 -1px 0 color-mix(in srgb, #000 22%, var(--pc)), 0 2px 4px rgba(0,0,0,.25); }
.pbtn.on .circle { outline:3px solid var(--text); outline-offset:3px; }
.chead h2 { white-space:nowrap; }
@media (max-width: 600px) {
  .wrap { overflow-x:clip; }
  .chead { flex-wrap:wrap; gap:2px 10px; }
  .chead .sub { min-width:0; }
  .heatcard .carbat { flex-wrap:wrap; gap:8px 18px; }
  .heatcard .hdiff { margin-left:0; text-align:left; }
  .nowcard .now { gap:12px; }
  .cover { width:88px; height:88px; flex-basis:88px; border-radius:14px; }
  .now > :last-child { min-width:0; }
  .ntitle { font-size:22px; }
  .mctls { gap:10px; margin-top:12px; }
  .mctl { width:42px; height:42px; flex-basis:42px; --mdc-icon-size:24px; }
  .mctl.mplay { width:54px; height:54px; flex-basis:54px; --mdc-icon-size:32px; }
  .facts { grid-template-columns:minmax(0,1fr) minmax(0,1fr); }
}
/* v1.45: Spotify/SoundCloud-mærke på playlister */
.plbox { position:relative; display:block; }
.plbox .plimg { display:flex; align-items:center; justify-content:center; }
.plsrc { position:absolute; right:6px; bottom:6px; width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#fff; --mdc-icon-size:17px; box-shadow:0 2px 6px rgba(0,0,0,.35); }
.plsrc.spotify { background:#1db954; }
.plsrc.soundcloud { background:#ff5500; }
.pl.soundcloud .plimg.noimg { background:linear-gradient(160deg, color-mix(in srgb, #ff5500 30%, var(--soft)), var(--soft)); color:#ff8a4c; }
/* v1.49: personknapper som iPhone-knapper (afrundet firkant, ensfarvet, ingen glans) */
.pbtn .circle { width:58px; height:52px; border-radius:15px; background:var(--pc); box-shadow:0 1px 2px rgba(0,0,0,.18), 0 3px 8px color-mix(in srgb, var(--pc) 28%, transparent); font-size:24px; letter-spacing:.01em; transition:transform .1s ease, filter .1s ease; }
.pbtn:active .circle { transform:scale(.94); filter:brightness(.92); box-shadow:0 1px 2px rgba(0,0,0,.18); }
.pbtn.on .circle { outline:3px solid var(--text); outline-offset:3px; transform:none; }
.wrap.dark .pbtn .circle { box-shadow:0 1px 2px rgba(0,0,0,.5); }
/* v1.49: Næste 30 dage – hele toppen åbner kalenderen */
.chead.ucal { cursor:pointer; align-items:center; margin:-6px -8px 4px; padding:6px 8px; border-radius:12px; }
.chead.ucal ha-icon { color:var(--muted); --mdc-icon-size:26px; }
.chead.ucal:hover { background:var(--soft); }
.chead.ucal:focus-visible { outline:3px solid var(--accent); outline-offset:0; }
/* v1.49: musik – kolonner kan rulle i stedet for at kortene glider ind over hinanden */
main.musicmain .col { overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; }
main.musicmain .col > .card { flex-shrink:0; }
main.musicmain .col > .card.grow { flex:1 0 auto; }
.nowcard .chead, .card .chead:has(.mall) { align-items:center; gap:10px; }
.nowcard .chead .sub { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mini.mall, .mini.mparty { display:inline-flex; align-items:center; gap:6px; flex:none; font-size:14px; padding:7px 12px; --mdc-icon-size:18px; }
.wrap .mini.mparty { background:var(--val); border-color:var(--val); color:#fff; }
.card .chead:has(.mall) .sub { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.wrap .mctl.mshuf { margin-left:6px; width:auto; flex:0 0 auto; border-radius:999px; padding:0 16px 0 12px; gap:8px; font:700 15px var(--bfont); --mdc-icon-size:22px; }
.wrap .mctl.mshuf.on { background:var(--text); border-color:var(--text); color:var(--card); }
.nfrom { display:flex; align-items:center; gap:6px; --mdc-icon-size:18px; } .nfrom ha-icon { flex:none; }
.plw { position:relative; min-width:0; display:flex; }
.plw .pl { flex:1; }
.plfav { position:absolute; top:6px; left:6px; width:34px; height:34px; border-radius:50%; border:0; padding:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,.42); color:#fff; cursor:pointer; --mdc-icon-size:20px; }
.plfav.on { color:#ff4d6d; background:rgba(255,255,255,.92); }
.plfav:active { transform:scale(.9); }
.mallmodal { width:min(720px, 94vw); display:flex; flex-direction:column; max-height:88vh; overflow:hidden; }
.mtabs { display:flex; gap:8px; margin-bottom:12px; }
.mtab { flex:1; display:flex; align-items:center; justify-content:center; gap:8px; padding:11px; border-radius:12px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:700 15px var(--bfont); cursor:pointer; --mdc-icon-size:20px; }
.mtab span { font-weight:600; color:var(--muted); }
.mtab.spotify.on { background:#1db954; border-color:#1db954; color:#fff; }
.mtab.soundcloud.on { background:#ff5500; border-color:#ff5500; color:#fff; }
.mtab.on span { color:rgba(255,255,255,.85); }
.mrows { overflow-y:auto; display:flex; flex-direction:column; gap:4px; min-height:0; }
.mrow { position:relative; display:flex; align-items:center; }
.mrowplay { flex:1; min-width:0; display:flex; align-items:center; gap:12px; padding:6px 48px 6px 6px; border-radius:12px; border:0; background:none; color:var(--text); font:600 15px/1.2 var(--bfont); text-align:left; cursor:pointer; }
.mrowplay:hover { background:var(--soft); }
.mrowplay span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mrimg { width:48px; height:48px; flex:0 0 48px; border-radius:8px; object-fit:cover; background:var(--soft); --mdc-icon-size:24px; }
.mrow .plfav { top:50%; left:auto; right:6px; transform:translateY(-50%); background:var(--soft); color:var(--muted); }
.mrow .plfav.on { color:#ff4d6d; }
/* v1.49: Party-skærm */
.party { position:fixed; inset:0; z-index:20; background:#0e0d0c; color:#fff; display:flex; flex-direction:column; overflow:hidden; }
.pbg { position:absolute; inset:0; }
.pbg canvas { width:100%; height:100%; display:block; }
.ptopbar, .pbody { position:relative; }
.ptopbar { display:flex; justify-content:flex-end; align-items:center; gap:12px; padding:18px 22px; }
.ptoggle { display:flex; align-items:center; gap:12px; padding:10px 16px; border-radius:999px; border:1px solid rgba(255,255,255,.25); background:rgba(0,0,0,.35); color:#fff; font:700 16px var(--bfont); cursor:pointer; }
.ptoggle:disabled { opacity:.6; }
.pclose { width:52px; height:52px; border-radius:50%; border:1px solid rgba(255,255,255,.25); background:rgba(0,0,0,.35); color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer; --mdc-icon-size:28px; }
/* v1.71: sangtekst fylder venstre side; sang, kø og små QR-koder står til højre */
.pbody { flex:1; min-height:0; display:grid; grid-template:"ly now" auto "ly q" minmax(0,1fr) "ly qr" auto / minmax(0,1.2fr) minmax(0,1fr); gap:22px 56px; padding:0 4vw 28px; }
.ply { grid-area:ly; position:relative; min-width:0; min-height:0; overflow:hidden; }
.lylist { position:absolute; left:0; right:0; top:0; transition:transform .3s ease-out; will-change:transform; }
.lylist p { margin:0; padding:9px 0; font:700 clamp(24px, 4.4vh, 44px)/1.2 var(--hfont); color:rgba(255,255,255,.3); overflow-wrap:anywhere; }
.lylist p.near { color:rgba(255,255,255,.55); }
.lylist p.on { color:#fff; }
.lyplain { height:100%; overflow:auto; white-space:pre-wrap; font:600 22px/1.5 var(--bfont); color:rgba(255,255,255,.85); }
.lyplain small { display:block; font-size:16px; color:rgba(255,255,255,.6); margin-bottom:12px; }
.lynone { height:100%; display:flex; align-items:center; font-size:22px; color:rgba(255,255,255,.6); }
.lyadj { display:flex; align-items:center; gap:10px; margin-right:auto; padding-left:calc(4vw - 22px); font-size:15px; color:rgba(255,255,255,.6); }
.lyadj button { padding:10px 14px; border-radius:999px; border:1px solid rgba(255,255,255,.2); background:none; color:rgba(255,255,255,.8); font:600 15px var(--bfont); cursor:pointer; }
.pvol { display:flex; align-items:center; gap:4px; border-radius:999px; border:1px solid rgba(255,255,255,.25); background:rgba(0,0,0,.35); margin-left:auto; }
.pvol button { width:64px; height:52px; border:0; border-radius:999px; background:none; color:#fff; display:grid; place-items:center; cursor:pointer; touch-action:manipulation; --mdc-icon-size:30px; }
.pvol button:active { background:rgba(255,255,255,.2); }
.pvol b { min-width:40px; text-align:center; font:800 22px var(--hfont); font-variant-numeric:tabular-nums; }
.pvol.moff b { opacity:.45; }
.pvol .pmute { border-left:1px solid rgba(255,255,255,.2); border-radius:0 999px 999px 0; }
.pvol .pmute.on { background:#fff; color:#1c1a17; }
.lyadj + .pvol { margin-left:0; }
.pnow { grid-area:now; display:flex; align-items:center; gap:22px; min-width:0; }
.pnow > div:last-child { min-width:0; }
.pcover { flex:none; width:clamp(96px, 17vh, 180px); aspect-ratio:1; height:auto; border-radius:18px; object-fit:cover; background:rgba(255,255,255,.08); --mdc-icon-size:64px; color:rgba(255,255,255,.5); }
.party .ptitle { font:800 34px/1.1 var(--hfont); overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
.partist { font-size:20px; margin-top:6px; color:rgba(255,255,255,.75); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
/* Køen viser kun hele rækker: resten ombrydes til en spalte uden for kassen */
.pqueue { grid-area:q; display:flex; flex-flow:column wrap; align-content:flex-start; column-gap:40px; row-gap:6px; min-height:0; overflow:hidden; }
.pqueue > * { width:100%; box-sizing:border-box; }
.pqlbl { font:700 15px var(--bfont); color:rgba(255,255,255,.6); margin-bottom:2px; }
.pnext { display:flex; align-items:center; gap:12px; padding:7px 12px; border-radius:14px; border:0; background:rgba(255,255,255,.07); color:#fff; font:inherit; text-align:left; cursor:pointer; }
.pnext:disabled { cursor:default; }
.pnext.first { background:rgba(255,255,255,.16); }
.pnext:active:not(:disabled), .pnext.go { background:rgba(255,255,255,.32); }
.pqn { flex:0 0 20px; font:700 15px var(--bfont); color:rgba(255,255,255,.55); text-align:right; }
.pnimg { width:44px; height:44px; flex:0 0 44px; border-radius:8px; object-fit:cover; --mdc-icon-size:22px; }
.pqr { grid-area:qr; display:grid; grid-template-columns:1fr 1fr; gap:20px; }
.pqi { display:flex; align-items:center; gap:14px; min-width:0; }
.pqi > div:last-child { min-width:0; }
.qrbox { flex:none; width:clamp(116px, 16vh, 150px); aspect-ratio:1; border-radius:12px; overflow:hidden; background:#fff; }
.qrbox svg { width:100%; height:100%; display:block; }
.pqrtxt { font:800 20px var(--hfont); }
.pqrsub { font-size:16px; color:rgba(255,255,255,.75); overflow-wrap:anywhere; }
.pmsg { grid-column:1 / -1; display:flex; flex-direction:column; gap:4px; font-size:16px; color:rgba(255,255,255,.8); }
.pmsg b { font:800 20px var(--hfont); color:#fff; }
.pmsg small { color:#ffb4a8; }
/* v1.61: Kø-dialog på Musik */
.mini.mqueue { display:inline-flex; align-items:center; gap:6px; flex:none; font-size:14px; padding:7px 12px; --mdc-icon-size:18px; }
.mqmodal .chead { align-items:center; gap:10px; }
.mqmodal .chead .sub { flex:1; }
.mqmodal.busy .mrows { opacity:.55; pointer-events:none; }
.mqlbl { font:700 13px var(--bfont); text-transform:uppercase; letter-spacing:.06em; color:var(--muted); margin:10px 6px 4px; }
.mqlbl span { font-weight:600; text-transform:none; letter-spacing:0; }
.mqnow .mqlbl { margin-top:0; }
.mqrow { display:flex; align-items:center; gap:6px; border-radius:12px; }
.mqrow.cur { gap:12px; padding:6px; background:var(--soft); }
.mqplay { flex:1; min-width:0; display:flex; align-items:center; gap:12px; padding:6px; border-radius:12px; border:0; background:none; color:var(--text); text-align:left; cursor:pointer; font:inherit; }
.mqplay:hover:not(:disabled) { background:var(--soft); }
.mqplay:disabled { cursor:default; }
.mqnum { flex:0 0 22px; text-align:right; font:700 14px var(--bfont); color:var(--muted); }
.mqimgw { position:relative; flex:0 0 48px; display:block; }
.mqimgw .plsrc { position:absolute; right:-4px; bottom:-4px; width:20px; height:20px; --mdc-icon-size:13px; }
.mqtxt { min-width:0; display:flex; flex-direction:column; gap:2px; }
.mqtxt b { font:600 15px/1.2 var(--bfont); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mqtxt small { color:var(--muted); font-size:13px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mqbtns { display:flex; gap:4px; flex:none; }
.mqb { width:40px; height:40px; display:grid; place-items:center; border-radius:10px; border:1px solid var(--line); background:var(--soft); color:var(--text); cursor:pointer; --mdc-icon-size:22px; }
.mqb:disabled { opacity:.3; cursor:default; }
.mqb.mqdel { color:#d64545; }
.mqmore, .mqhint { color:var(--muted); font-size:13px; padding:8px 6px; text-align:center; }
@media (max-width: 600px) { .mqb { width:34px; height:34px; } .mqnum { display:none; } .mqbtns { gap:2px; } }
.pnext div { min-width:0; display:flex; flex-direction:column; }
.pnext b, .pnext small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.pnext small { color:rgba(255,255,255,.7); }
@media (max-width: 900px), (orientation: portrait) { .pbody { grid-template:"now" auto "ly" minmax(0,1.6fr) "q" minmax(0,1fr) "qr" auto / minmax(0,1fr); } }
@media (max-width: 600px) { .pbody { grid-template:"now" auto "ly" minmax(0,1fr) "qr" auto / minmax(0,1fr); gap:16px; } .pqueue, .lyadj > span { display:none; } .lyadj { padding:0; gap:6px; } .lyadj button { padding:8px 10px; font-size:13px; } .ptopbar { padding:12px; gap:8px; flex-wrap:wrap; } .pvol { order:1; margin:0 !important; } .pclose { order:2; margin-left:auto; } .ptoggle { font-size:13px; padding:8px 10px; gap:6px; } .pcover { width:80px; } .party .ptitle { font-size:22px; } .partist { font-size:16px; } .lylist p { font-size:22px; } .pqi { flex-direction:column; align-items:flex-start; gap:6px; } .pqr { gap:12px; } }
/* v1.49: Roborock rum */
.rbmodal .chead { align-items:center; }
.rbrooms { display:flex; flex-wrap:wrap; gap:10px; margin:6px 0 16px; }
.rbroom { display:inline-flex; align-items:center; gap:6px; padding:12px 18px; border-radius:14px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 16px var(--bfont); cursor:pointer; --mdc-icon-size:18px; }
.rbroom.on { background:var(--val); border-color:var(--val); color:#fff; }
.rbpass { display:flex; align-items:center; gap:8px; margin-bottom:18px; }
.rbpass > span { font-weight:600; color:var(--muted); margin-right:6px; }
.rbp { min-width:60px; padding:11px 14px; border-radius:12px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:700 16px var(--bfont); cursor:pointer; }
.rbp.on { background:var(--text); color:var(--card); border-color:var(--text); }
.cbtns { display:flex; gap:10px; }
.cbtns .hbtn { padding:14px; font-size:16px; }
.cbtns .hbtn:disabled { opacity:.5; cursor:default; }
/* v1.50: lys med lysstyrke */
.lighttile { display:flex; flex-direction:column; gap:6px; }
.lighttile .ltog { display:flex; align-items:center; gap:12px; width:100%; background:none; border:0; padding:0; color:inherit; font:inherit; text-align:left; cursor:pointer; }
.lighttile .ltog .htxt { flex:1; min-width:0; }
.lighttile .lrow input { --val:#e7a93c; }
.lighttile.on .hico { color:#e7a93c; }
/* v1.51 */
@media (max-width: 900px) {
  main.musicmain .col { overflow:visible; overscroll-behavior:auto; }
  main.musicmain .col > .card.grow { flex:none; }
}
@media (max-width: 600px) {
  .mctls { gap:8px; flex-wrap:wrap; }
  .mctl { width:42px; height:42px; flex-basis:42px; --mdc-icon-size:22px; }
  .mctl.mplay { width:52px; height:52px; flex-basis:52px; }
  .nowcard .now { flex-wrap:wrap; }
  .nowcard .nowtxt { min-width:0; flex:1 1 160px; }
  .cover { width:88px; height:88px; flex-basis:88px; }
  .ntitle { font-size:22px; }
}
.sk3tabs { display:none; }
@media (max-width: 600px) {
  .sk3tabs { display:flex; gap:6px; margin:0 0 10px; overflow-x:auto; }
  .sk3tab { flex:none; padding:8px 14px; border-radius:999px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:700 15px var(--bfont); cursor:pointer; }
  .sk3tab.on { background:var(--pc); border-color:var(--pc); color:#fff; }
  .sk3 { grid-template-columns:minmax(0,1fr); overflow:visible; }
  .sk3c { display:none; padding:0; }
  .sk3c.sel { display:block; }
  .sk3c + .sk3c { border-left:0; }
  .sk3h { display:none; }
  .sk3r { font-size:16px; grid-template-columns:48px minmax(0,1fr); padding:6px 6px; }
  .sk3r span { font-size:14px; }
  .sk3r b { white-space:normal; overflow:visible; }
}
.krow input { background:linear-gradient(90deg, #ffb46b, #fff3e0 50%, #cfe3ff); }
.krow.nok .volnum { color:var(--muted); }
.knum { min-width:58px; text-align:right; }
.lcols { display:flex; flex-wrap:wrap; gap:8px; padding:2px 0 2px 30px; }
.lcol { width:30px; height:30px; border-radius:50%; border:2px solid var(--line); background:var(--c); cursor:pointer; padding:0; }
.lcol.on { box-shadow:0 0 0 3px var(--card), 0 0 0 5px var(--c); }
.lcol:disabled { opacity:.4; }
.pcorner { margin-left:auto; flex:none; align-self:center; display:flex; padding:0; border:0; background:none; color:var(--text); cursor:pointer; font:inherit; }
.pchead { display:flex; align-items:center; gap:6px; font:800 16px var(--hfont); --mdc-icon-size:18px; color:var(--val); }
.pchead span { margin-left:auto; padding-left:12px; font:600 12px var(--bfont); color:var(--muted); }
.pcqrs { display:flex; gap:14px; }
.pcq { display:flex; flex-direction:column; align-items:center; gap:2px; }
.pcbox { width:118px; height:118px; border-radius:10px; overflow:hidden; background:#fff; margin-bottom:4px; }
.pcbox svg { width:100%; height:100%; display:block; }
.pcq b { font-size:14px; }
.pcq small { font-size:12px; color:var(--muted); max-width:130px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.nowcard .now { flex-wrap:wrap; }
.nowcard .nowtxt { flex:1 1 300px; min-width:min(300px, 100%); }
@media (max-width: 600px) { .pcorner { margin:4px auto 0; flex-basis:100%; justify-content:center; } .pcbox { width:110px; height:110px; } }

/* v1.53 */
.pcmobile { display:none; }
@media (max-width: 600px) {
  .nowcard .pcorner { display:none; }
  .pcmobile { display:block; grid-column:1 / -1; }
  .pcmobile .pcorner { display:flex; margin:0 auto; padding:14px; border-radius:20px; background:var(--card); border:1px solid var(--line); }
}
.chbox { width:34px; height:34px; flex:0 0 34px; border-radius:50%; border:2px solid var(--line); background:var(--card); color:transparent; display:flex; align-items:center; justify-content:center; cursor:pointer; padding:0; --mdc-icon-size:20px; }
.chbox:hover { border-color:var(--muted); color:var(--line); }
.chbox.on { background:var(--bc); border-color:var(--bc); color:#fff; cursor:default; }
.chrow.soon .chbox { width:30px; height:30px; flex-basis:30px; }
.chrow.done .chico { background:var(--soft); border:1px solid var(--line); color:var(--muted); }
.chcard .chead.ucal .sub { margin-left:8px; }
.chcard .chead.ucal ha-icon:last-child { margin-left:auto; }
.chsure { display:flex; align-items:center; gap:12px; font-size:18px; margin:4px 0 18px; }
.stale { display:inline-flex; align-items:center; gap:4px; margin-left:auto; padding:3px 10px; border-radius:999px; background:var(--soft); color:var(--muted); font:600 12.5px var(--bfont); --mdc-icon-size:15px; white-space:nowrap; }
.kgpill.stalepill { opacity:.7; }
.tmrow { display:flex; flex-wrap:wrap; gap:8px; margin:2px 0 10px; }
.tmchip { display:inline-flex; align-items:center; gap:6px; padding:6px 12px; border-radius:999px; background:var(--soft); font-weight:600; font-size:15px; --mdc-icon-size:18px; }
.tmchip.waste { background:color-mix(in srgb, #3f9b3a 18%, transparent); }
.tmchip.wx { white-space:nowrap; max-width:100%; overflow:hidden; }
.tmchip.wx > span { overflow:hidden; text-overflow:ellipsis; }
.tmchip .uvw { color:#b77900; font-weight:700; }
.card.tomorrow > .chead h2 { color:var(--val); }
.pinmodal { text-align:center; }
.pinlbl { margin-top:14px; font-weight:700; color:var(--muted); }
.pindots { display:flex; justify-content:center; gap:14px; margin:12px 0 16px; }
.pindots i { width:16px; height:16px; border-radius:50%; border:2px solid var(--text); }
.pindots i.on { background:var(--text); }
.pindots.bad i { border-color:#d43c3c; }
.pinpad { display:grid; grid-template-columns:repeat(3, 72px); gap:10px; justify-content:center; margin-bottom:16px; }
.pinpad button { height:60px; border-radius:16px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:700 24px var(--bfont); cursor:pointer; }

/* v1.53: jul (1.–27. dec) og nytår (28. dec–1. jan) på forsiden. Ingen animation. */
.cdchip .cdico { width:40px; height:40px; flex:0 0 40px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:24px; background:var(--card); --mdc-icon-size:24px; }
.cdchip { position:relative; }
.cdchip .cdico { position:relative; }
.cdlage { position:absolute; bottom:-6px; right:-8px; min-width:22px; height:20px; font-size:12px !important; padding:0 4px; box-sizing:border-box; border-radius:8px; background:#c8323b; color:#fff; font:800 14px var(--hfont); display:flex; align-items:center; justify-content:center; box-shadow:0 2px 6px rgba(0,0,0,.2); }
#nycd { font-variant-numeric:tabular-nums; }
.wrap.glow:not(.glas).xmas { --val:#b8262f; background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><g fill='%23fff' fill-opacity='.85'><circle cx='20' cy='30' r='2'/><circle cx='90' cy='12' r='1.4'/><circle cx='150' cy='60' r='2.4'/><circle cx='230' cy='25' r='1.6'/><circle cx='60' cy='110' r='1.5'/><circle cx='200' cy='120' r='2'/><circle cx='120' cy='160' r='1.3'/><circle cx='30' cy='200' r='2.2'/><circle cx='170' cy='215' r='1.5'/><circle cx='245' cy='180' r='1.2'/><circle cx='100' cy='240' r='1.8'/></g><g stroke='%23fff' stroke-width='1.2' stroke-linecap='round'><path d='M110 70v14M103 77h14M105 72l10 10M115 72l-10 10'/><path d='M225 245v12M219 251h12M221 247l8 8M229 247l-8 8'/><path d='M40 155v10M35 160h10'/></g></svg>") repeat, radial-gradient(1400px 700px at 50% -15%, #f6f9fb 0%, #dde6ee 55%, #d0dbe5 100%); }
.wrap.glow:not(.glas).xmas.dark { --snowa:.14; --val:#e2b955; --accent:#e2b955; --card:#163126; --card2:#0f2219; --line:rgba(170,220,180,.15); --glowtop:#1f4232; --glowmid:#163124; --glowedge:#0b1c13;
  background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><g fill='%23fff' fill-opacity='.16'><circle cx='20' cy='30' r='2'/><circle cx='90' cy='12' r='1.4'/><circle cx='150' cy='60' r='2.4'/><circle cx='230' cy='25' r='1.6'/><circle cx='60' cy='110' r='1.5'/><circle cx='200' cy='120' r='2'/><circle cx='120' cy='160' r='1.3'/><circle cx='30' cy='200' r='2.2'/><circle cx='170' cy='215' r='1.5'/><circle cx='245' cy='180' r='1.2'/><circle cx='100' cy='240' r='1.8'/></g><g stroke='%23fff' stroke-opacity='.16' stroke-width='1.2' stroke-linecap='round'><path d='M110 70v14M103 77h14M105 72l10 10M115 72l-10 10'/><path d='M225 245v12M219 251h12M221 247l8 8M229 247l-8 8'/><path d='M40 155v10M35 160h10'/></g></svg>") repeat, radial-gradient(1400px 760px at 50% -20%, #173526 0%, #0b1f15 55%, #06120c 100%); }
.wrap.xmas header.top { position:relative; }
.wrap.xmas header.top::after { content:""; position:absolute; left:14px; right:14px; top:-4px; height:26px; background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='26'><path d='M0 6 Q30 22 60 6 T120 6' fill='none' stroke='%232f6b3a' stroke-width='7' stroke-linecap='round'/><path d='M0 6 Q30 22 60 6 T120 6' fill='none' stroke='%23468a4f' stroke-width='3' stroke-dasharray='2 5'/><circle cx='30' cy='19' r='4.5' fill='%23c8323b'/><circle cx='90' cy='19' r='4.5' fill='%23d9a63a'/><circle cx='60' cy='7' r='2.5' fill='%23f3d27a'/></svg>") repeat-x center top / 120px 26px; pointer-events:none; opacity:.9; }
.wrap.xmas .cdchip .cdico { background:color-mix(in srgb, #c8323b 14%, var(--card)); }
.wrap.glow:not(.glas).ny { --val:#a77a1e; --accent:#c99a2e; background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><g fill='%23b8922f' fill-opacity='.35'><path d='M30 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'/><path d='M160 70l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z'/><path d='M90 160l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'/><circle cx='200' cy='30' r='1.5'/><circle cx='60' cy='90' r='1.2'/><circle cx='190' cy='190' r='1.6'/><circle cx='120' cy='40' r='1'/></g></svg>") repeat, radial-gradient(1400px 700px at 50% -15%, #f7f5ef 0%, #e4e2dc 55%, #d6d3cb 100%); }
.wrap.glow:not(.glas).ny.dark { --val:#e8c66a; --accent:#e8c66a; --card:#161a33; --card2:#0e1126; --line:rgba(232,198,106,.16); --glowtop:#232848; --glowmid:#181c38; --glowedge:#0b0d1f;
  background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><g fill='%23e8c66a' fill-opacity='.35'><path d='M30 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'/><path d='M160 70l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z'/><path d='M90 160l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'/><circle cx='200' cy='30' r='1.5'/><circle cx='60' cy='90' r='1.2'/><circle cx='190' cy='190' r='1.6'/><circle cx='120' cy='40' r='1'/></g></svg>") repeat, radial-gradient(1400px 760px at 50% -20%, #1b2046 0%, #0c0f26 55%, #05060f 100%); }
.wrap.ny header.top { position:relative; border-top:3px solid #d9b45a; }
.wrap.ny .cdchip .cdico { background:color-mix(in srgb, #d9b45a 22%, var(--card)); }


/* v1.57: kolonner der scroller får luft til kortenes skygge (ingen afskårne kanter) og ingen synlig scrollbar. */
main.energymain .col, main.musicmain .col, .col:has(> .rwcard), .col.pright { scrollbar-width:none; padding:6px 16px 28px; margin:-6px -16px -28px; }
main.energymain .col::-webkit-scrollbar, main.musicmain .col::-webkit-scrollbar, .col:has(> .rwcard)::-webkit-scrollbar, .col.pright::-webkit-scrollbar { display:none; }
@media (max-width: 900px) { main.energymain .col, main.musicmain .col, main.weathermain .col { padding:0; margin:0; } }
/* v1.56: ryddeligere top: ens chips, ingen ombrydning, citat på maks. to linjer, lyskæde der går hele vejen. */
header.top .bannerrow { justify-content:flex-end; gap:12px; }
header.top .bannerrow .banner.bquote { flex:1 1 auto; min-width:0; justify-content:flex-start; font-size:18px; line-height:1.25; padding-right:8px; }
header.top .bannerrow .banner.bquote ha-icon { --mdc-icon-size:26px; }
.bquote .qline { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; min-width:0; }
header.top .bannerrow .banner.bquote.qoff { visibility:hidden; }
header.top .tquick { margin-left:0; gap:12px; }
header.top .wchip, header.top .qchip-top { flex:none; height:60px; box-sizing:border-box; padding:0 16px 0 10px; gap:12px; border-radius:16px; background:var(--soft); border:1px solid var(--line); display:flex; align-items:center; }
header.top .wchip > div, header.top .qchip-top > div { min-width:0; white-space:nowrap; }
header.top .wchip b, header.top .qchip-top b { display:block; font:800 20px/1.15 var(--hfont); white-space:nowrap; }
header.top .wchip b { color:var(--text); }
header.top .wchip span:not(.cdico):not(.cdlage):not(.wicons), header.top .qchip-top > div > span { display:block; font-size:13px; line-height:1.3; color:var(--muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:230px; }
header.top .cdchip .cdico, header.top .qchip-top > ha-icon { width:40px; height:40px; flex:0 0 40px; border-radius:12px; display:flex; align-items:center; justify-content:center; background:var(--card); font-size:24px; }
header.top .qchip-top > ha-icon { --mdc-icon-size:26px; }
.wicons { display:flex; flex:none; align-items:center; gap:4px; }
.wicons img.wimg, .wicons .wlogo { width:40px !important; height:40px !important; min-width:40px; max-width:none; flex:0 0 40px; object-fit:cover; display:block; margin:0; border-radius:11px; box-sizing:border-box; }
.wrap.xmas header.top::after { left:30px; right:30px; top:0; height:22px; opacity:1;
  background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='96' height='22'><path d='M0 2 Q24 13 48 2 Q72 13 96 2' fill='none' stroke='%23234d2c' stroke-width='2.2' stroke-linecap='round'/><g stroke='%232c5f37' stroke-width='1.2'><path d='M24 7.6v2.4M72 7.6v2.4'/></g><rect x='21.5' y='9' width='5' height='3' rx='1' fill='%23586b5c'/><rect x='69.5' y='9' width='5' height='3' rx='1' fill='%23586b5c'/><ellipse cx='24' cy='16' rx='4' ry='5.2' fill='%23d23a3f'/><ellipse cx='72' cy='16' rx='4' ry='5.2' fill='%23e3ae3c'/><ellipse cx='22.6' cy='14.3' rx='1.1' ry='1.7' fill='%23fff' fill-opacity='.55'/><ellipse cx='70.6' cy='14.3' rx='1.1' ry='1.7' fill='%23fff' fill-opacity='.55'/></svg>") repeat-x left top / 96px 22px; background-repeat:round no-repeat; }
.wrap.xmas header.top { padding-top:24px; }
.wrap.xmas.dark header.top::after { filter:brightness(1.25); }
@media (max-width: 1500px) { header.top .bannerrow .banner.bquote { font-size:16px; } header.top .wchip span:not(.cdico):not(.cdlage):not(.wicons), header.top .qchip-top > div > span { max-width:170px; } }
header.top.hwrap { flex-wrap:wrap; row-gap:12px; }
header.top.hwrap .bannerrow { order:3; flex:1 1 100%; justify-content:flex-start; flex-wrap:wrap; }
header.top.hwrap .tquick { margin-left:auto; }
header.top.hwrap .bannerrow .banner.bquote { display:none; }
@media (max-width: 600px) {
  header.top .bannerrow, header.top.hwrap .bannerrow { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  header.top .tquick, header.top.hwrap .tquick { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin:0; }
  header.top .wchip, header.top .qchip-top { width:auto; min-width:0; padding:0 10px 0 8px; gap:10px; }
  header.top .bannerrow .wchip:has(.wicons > :nth-child(2)) { grid-column:1 / -1; }
  header.top .bannerrow .banner { grid-column:1 / -1; }
  header.top .wchip span:not(.cdico):not(.cdlage):not(.wicons), header.top .qchip-top > div > span { max-width:none; }
  header.top .wchip b, header.top .qchip-top b { font-size:18px; overflow:hidden; text-overflow:ellipsis; }
}
/* v1.58: skærm-menu og plads til skærmtastaturet */
.wrap.kbopen .overlay { padding-bottom:var(--kbh, 330px); }
.wrap.kbopen .modal { max-height:calc(100vh - var(--kbh, 330px) - 24px); }
.admmodal { width:min(560px, 94vw); }
#clock { user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; }
.admgrid { display:grid; gap:10px; }
.admbtn { display:flex; align-items:center; gap:14px; width:100%; text-align:left; padding:14px 16px; border-radius:14px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 17px var(--bfont); cursor:pointer; }
.admbtn ha-icon { --mdc-icon-size:28px; flex:0 0 auto; }
.admbtn span { display:flex; flex-direction:column; gap:2px; }
.admbtn small { font-weight:400; font-size:13px; color:var(--muted); }
.admbtn.warn ha-icon { color:#d43c3c; }
.admhint { margin-top:12px; font-size:13px; color:var(--muted); }
.admhint code { font-size:12px; }
.admmsg { margin-top:12px; padding:10px 12px; border-radius:12px; background:var(--accentbg); color:var(--text); font-size:15px; }
/* v1.65.1: Hjemmet på liggende skærme ≥ 1100 px: sektionerne deler rækker efter antal felter
   (fx Vask & opvask + Robotter på én række, Lys med alle fire lamper på den næste), så siden ikke skal rulles. */
@media (min-width: 1100px) and (orientation: landscape) {
  main.housemain { display:flex; flex-wrap:wrap; gap:16px; align-content:flex-start; }
  main.housemain > .hsec { flex:var(--hc, 3) 1 calc(var(--hc, 3) * 240px); min-width:0; margin:0; }
  main.housemain .hgrid { grid-template-columns:repeat(var(--hc, 3), minmax(0,1fr)); }
}
/* v1.65: store liggende skærme (fx 24" 1920x1080) – Energi, Hjemmet og Musik vises uden at rulle */
.ecol { display:contents; }
@media (min-width: 1400px) and (orientation: landscape) {
  main.energymain { grid-template-columns:minmax(0,1fr) minmax(0,1.3fr); }
  main.energymain .col.eright { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:16px; align-items:start; }
  main.energymain .ecol { display:flex; flex-direction:column; gap:16px; min-width:0; }
  main.musicmain .plgrid { grid-template-columns:repeat(6, minmax(0,1fr)); gap:10px; }
  main.musicmain .plsub { margin-top:8px; }
}
/* v1.67: Musiksiden er lavere, så radiokanalerne ses uden at rulle på liggende skærme.
   Gruppeknappen står ud for højttalerens navn, og "Hele gruppen" fylder kun én linje. */
main.musicmain .spkgrid { gap:10px; }
@media (min-width: 601px) {
  .srccols { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:0 14px; align-items:start; }
  .srccols > section { min-width:0; }
  main.musicmain .srccols .plgrid { grid-template-columns:repeat(3, minmax(0,1fr)); }
  .srccols .mtrow { gap:8px; padding:7px 8px; }
  .srccols .mtname { white-space:normal; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; font-size:15px; line-height:1.2; }
  .srccols .mtbtn:not(.pri) { font-size:0; gap:0; }
  .srccols .mtbtn { min-width:44px; min-height:44px; justify-content:center; padding:8px; --mdc-icon-size:24px; }
  .wrap.kbopen main.musicmain .col:nth-child(2) { padding-bottom:calc(var(--kbh, 330px) + 28px); }
}
@media (min-width: 601px) and (max-width: 900px) { .wrap.kbopen main.musicmain .col:nth-child(2) { padding-bottom:75vh; } }
main.musicmain .spk { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 10px; align-items:center; padding:9px 12px; }
main.musicmain .spk.sel { padding:8px 11px; }
main.musicmain .spk .volrow { grid-column:1 / -1; grid-row:2; }
main.musicmain .spk .hbtn.grp { min-height:44px; padding:8px 12px; white-space:nowrap; }
main.musicmain .spktag { padding:0; }
@media (min-width: 601px) {
  main.musicmain .spkmaster { display:flex; align-items:center; gap:14px; padding:2px 14px; margin-bottom:10px; }
  main.musicmain .spkmaster .mlabel { flex:0 0 auto; }
  main.musicmain .spkmaster .volrow { flex:1; min-width:0; }
}
@media (min-width: 1100px) and (orientation: landscape) {
  main.musicmain .col { gap:12px; }
  main.musicmain .nowcard, main.musicmain .nowcard ~ .card { padding-top:12px; padding-bottom:12px; }
  main.musicmain .nowcard .chead, main.musicmain .nowcard ~ .card .chead { margin-bottom:8px; }
  main.musicmain .cover { width:124px; height:124px; flex-basis:124px; border-radius:14px; }
  main.musicmain .ntitle { font-size:26px; }
  main.musicmain .nartist { font-size:16px; margin-top:4px; }
  main.musicmain .mctls { margin-top:8px; }
  main.musicmain .mctl { width:48px; height:48px; flex-basis:48px; --mdc-icon-size:26px; }
  main.musicmain .mctl.mplay { width:56px; height:56px; flex-basis:56px; --mdc-icon-size:32px; }
  main.musicmain .radios { gap:8px; }
  main.musicmain .radio { padding:11px 14px; }
}
@media (min-width: 1100px) and (max-width: 1399px) and (orientation: landscape) {
  main.musicmain .now { flex-wrap:nowrap; gap:14px; }
  main.musicmain .nowtxt { flex:1 1 0; min-width:0; }
  main.musicmain .mctls { gap:8px; }
  main.musicmain .pcbox { width:84px; height:84px; }
  main.musicmain .pcq small { display:none; }
}
/* v1.68: Energi – kortene deler altid hele højden, så spalterne slutter samme sted, uanset hvad der står i dem. */
.prnow { min-width:0; } .prnow .pbig { white-space:nowrap; margin-top:4px; }
.facts > .fact:last-child:nth-child(odd) { grid-column:1 / -1; }
.hdiff .eyebrow { white-space:nowrap; }
@media (min-width: 901px) {
  main.energymain .ecol > .card { flex:1 0 auto; }
  main.energymain .ecol .facts { flex:1; grid-auto-rows:minmax(min-content, 1fr); }
  main.energymain .ecol > .card .chead { flex:none; }
}
@media (min-width: 1400px) and (orientation: landscape) {
  main.energymain .col.eright { align-items:stretch; }
  main.energymain .heatcard .carbat { gap:18px; justify-content:space-between; }
  main.energymain .heatcard .carbat { margin-bottom:10px; }
}
/* v1.68: det valgte filter i Kalender skal kunne ses, også i det blå design */
.wrap.glow .pill.on { background:var(--text); border-color:var(--text); color:var(--card); }
.wrap.glow .mini.ok { background:#2c9a5a; border-color:#2c9a5a; color:#fff; }
/* v1.68: Kalender – alle uger på én gang på liggende skærme */
.ccol { display:contents; }
.cmore { align-self:flex-start; margin-top:4px; padding:6px 12px; border-radius:10px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 13px var(--bfont); cursor:pointer; }
.cweek [hidden] { display:none !important; }
.modal.cwmodal { width:min(760px, 94vw); } .cwmodal .cweek { border:0; background:none; box-shadow:none; padding:0; } .cwmodal .addbtns { margin-top:14px; }
@media (min-width: 1101px) and (orientation: landscape) {
  .cgrid { display:flex; align-items:stretch; height:100%; box-sizing:border-box; }
  .ccol { flex:1 1 0; min-width:0; min-height:0; display:flex; flex-direction:column; gap:14px; }
  .ccol > .cweek { flex:1 0 auto; }
  .cgrid.t1 .ccol { gap:10px; } .cgrid.t1 .cweek { padding:9px 14px; } .cgrid.t1 .cwh { margin-bottom:3px; }
  .cgrid.t1 .cday { padding:3px 0; } .cgrid.t1 .cday.today { padding:3px 6px; } .cgrid.t1 .cevs { gap:1px; }
  .cgrid.t1 .cb .tag { padding-top:0; padding-bottom:0; }
  .cgrid.t2 .cev { font-size:13px; line-height:1.2; } .cgrid.t2 .cev .cn { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; }
  .cgrid.t2 .cev { grid-template-columns:86px minmax(0,1fr) auto; }
  .cgrid.t2 .cday { padding:2px 0; } .cgrid.t2 .cwh b { font-size:17px; } .cgrid.t2 .cb > * { transform:scale(.85); transform-origin:right center; margin-top:-2px; margin-bottom:-2px; }
}
/* v1.68: Tjek ind har samme størrelse på alle trin, så knapperne bliver på samme sted; pligterne står i to spalter */
.modal.ciwiz { width:min(1080px, 94vw); height:min(760px, 92vh); height:min(760px, 92dvh); max-height:none; box-sizing:border-box; overflow:hidden; }
.cwbody { min-height:0; display:flex; flex-direction:column; }
.cwbody > * { flex:none; }
.cwtop, .cwnav { flex:none; } .cwtop { height:32px; }
.cwnav .big { height:60px; padding-top:0; padding-bottom:0; box-sizing:border-box; }
.cwnav > button:last-child { min-width:150px; } .cwnav > button.parrow:last-child { min-width:120px; }
.cwbody > .cwdone { margin:auto; width:min(720px, 100%); }
.cwbody .cilist { overflow:visible; }
@media (min-width: 701px) {
  .cwbody .cilist { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px 12px; }
  .cwbody .citask { min-height:52px; box-sizing:border-box; }
}
@media (max-width: 700px) { .cwnav .big { min-width:0; flex:0 1 auto; padding-left:16px; padding-right:16px; } }
.wishhead { display:flex; align-items:center; justify-content:space-between; gap:10px; }
/* v1.69: bundbjælken står på alle sider, og den side, man er på, er markeret */
.dock { flex:none; }
.wrap .dbtn.on, .wrap.glow .dbtn.on { background:var(--text); border-color:var(--text); color:var(--card); }
.wrap .dbtn.on ha-icon { color:inherit; }
.upcoming [hidden], .umore[hidden] { display:none !important; }
.umore { flex:none; align-self:flex-start; margin-top:6px; padding:8px 14px; border-radius:10px; border:1px solid var(--line); background:var(--soft); color:var(--text); font:600 14px var(--bfont); cursor:pointer; }
.upcoming.tight .uitem { padding-top:3px; padding-bottom:3px; } .upcoming.tight .uitem.special { margin:0; } .upcoming.tight .week { margin:6px 0 2px; }
.people.tight { gap:5px; } .people.tight .prow { padding-top:4px; padding-bottom:4px; }
.lcols { flex-wrap:nowrap; justify-content:space-between; padding-left:0; gap:6px; } .lcol { flex:0 1 34px; width:auto; height:auto; aspect-ratio:1; min-width:0; }
@media (min-width: 1100px) and (orientation: landscape) {
  main.musicmain .radios { display:grid; grid-template-columns:repeat(var(--rn, 6), minmax(0,auto)); }
  main.musicmain .radio { justify-content:center; padding:11px 8px; min-width:0; }
  main.musicmain .radio ha-icon { display:none; }
  main.housemain .hacts { flex-wrap:nowrap; } main.housemain .hacts .hbtn { min-width:0; padding-left:6px; padding-right:6px; }
}
.plgrid .plname, .plpair .plsub { min-width:0; }
@media (min-width: 1400px) and (orientation: landscape) {
  main.musicmain { grid-template-columns:minmax(0,1.05fr) minmax(0,1fr); }
  main.musicmain .plgrid { grid-template-columns:repeat(8, minmax(0,1fr)); }
  main.musicmain .spk .hbtn.grp { padding:8px; font-size:14px; } main.musicmain .spk .spkhead { gap:10px; }
  .plpair { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:0 10px; } main.musicmain .plpair .plgrid { grid-template-columns:repeat(4, minmax(0,1fr)); }
  .plpair .plsub { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  main.energymain .ecol .card { padding-top:12px; padding-bottom:12px; } main.energymain .ecol .chead { margin-bottom:6px; }
  main.energymain .ecol .batbar { margin:8px 0 4px; } main.energymain .ecol .batsub { margin-bottom:6px; }
  main.energymain .ecol .fact { padding-top:5px; padding-bottom:5px; } main.energymain .ecol .facts { gap:6px 8px; }
}
@media (min-width: 901px) { main.energymain .col, main.musicmain .col { padding-bottom:12px; margin-bottom:-12px; } }
.wishhead .mini { display:inline-flex; align-items:center; gap:6px; --mdc-icon-size:18px; text-transform:none; letter-spacing:0; }
`;

// v1.70: himmel og glasskær tegnes én gang pr. stemning på et lille lærred og strækkes derefter op.
// Det ser ud som farveovergange i CSS, men koster kun en brøkdel at tegne på en langsom maskine.
// Hver plet er [x %, y %, bredde, højde, farve, styrke] i et billede på 1536 x 864.
const GLAS_ART = {
  dag: {
    gl: ["255,255,255", 0.72, 0.36, 0.26, 0.46],
    page: { sky: [[0, "#a3c7e6"], [0.45, "#c3daec"], [1, "#a9c3da"]], glow: [18, -8, 1100, 520, "255,243,217", 1] },
    home: { sky: [[0, "#7fb0dc"], [0.104, "#a9cbe8"], [0.197, "#dfeaf3"], [0.206, "#eef4f8"], [1, "#a9c3da"]], glow: [74, 15, 700, 200, "255,240,210", 0.9] },
    spots: [[12, 78, 620, 460, "70,150,215", 0.75], [46, 52, 560, 420, "120,205,210", 0.65], [88, 86, 640, 460, "125,140,225", 0.6], [74, 34, 480, 360, "255,214,160", 0.7]],
  },
  morgen: {
    gl: ["255,252,248", 0.72, 0.38, 0.28, 0.46],
    page: { sky: [[0, "#b9c6e6"], [0.45, "#f0d9dc"], [1, "#c9bfdc"]], glow: [18, -8, 1100, 520, "255,232,205", 1] },
    home: { sky: [[0, "#8fa9dc"], [0.074, "#c3bfe0"], [0.13, "#f3c9c4"], [0.17, "#ffd9ae"], [0.206, "#f7ebe6"], [1, "#c9bfdc"]], glow: [74, 16, 620, 110, "255,226,160", 1] },
    spots: [[12, 78, 620, 460, "240,160,170", 0.6], [46, 52, 560, 420, "255,205,165", 0.65], [88, 86, 640, 460, "160,150,225", 0.6], [74, 34, 480, 360, "255,222,170", 0.7]],
  },
  aften: {
    gl: ["255,214,208", 0.24, 0.1, 0.06, 0.13],
    page: { sky: [[0, "#2a2f58"], [0.4, "#26304f"], [1, "#0d1626"]] },
    home: { sky: [[0, "#1f2852"], [0.074, "#4a3d70"], [0.12, "#8a4f73"], [0.162, "#c9705f"], [0.195, "#26304f"], [1, "#0d1626"]], glow: [74, 15.3, 620, 72, "247,167,101", 0.9] },
    spots: [[12, 80, 640, 460, "150,70,130", 0.6], [52, 56, 600, 380, "215,105,95", 0.42], [90, 84, 640, 480, "80,80,175", 0.65]],
  },
  nat: {
    gl: ["180,218,252", 0.21, 0.09, 0.05, 0.12],
    page: { sky: [[0, "#12304a"], [0.4, "#0f2235"], [1, "#081320"]] },
    home: { sky: [[0, "#071423"], [0.162, "#12304a"], [0.206, "#0f2235"], [1, "#081320"]], glow: [74, 14.8, 700, 160, "47,98,136", 0.9] },
    spots: [[12, 80, 640, 460, "25,105,140", 0.55], [52, 54, 600, 400, "45,90,165", 0.45], [90, 84, 640, 480, "75,65,150", 0.5]],
  },
};
const glasCache = {};
function glasImage(key, w, h, draw) {
  if (glasCache[key]) return glasCache[key].css;
  try {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"));
    const bin = atob(c.toDataURL("image/png").split(",")[1]);
    const url = URL.createObjectURL(new Blob([Uint8Array.from(bin, (x) => x.charCodeAt(0))], { type: "image/png" }));
    const img = new Image(); // holder billedet afkodet, så det ikke blinker, når kortet tegnes om
    img.src = url;
    glasCache[key] = { img, css: `url("${url}") center / 100% 100% no-repeat` };
  } catch (e) {
    glasCache[key] = { css: "" }; // uden lærred bruges de enkle farveovergange i stilen
  }
  return glasCache[key].css;
}
function glasArt(mood, home) {
  const a = GLAS_ART[mood];
  const [rgb, ...al] = a.gl;
  return {
    gl: glasImage(`gl-${mood}`, 96, 64, (g) => {
      const f = g.createLinearGradient(0, 0, 96, 64);
      [0, 0.34, 0.62, 1].forEach((p, i) => f.addColorStop(p, `rgba(${rgb},${al[i]})`));
      g.fillStyle = f;
      g.fillRect(0, 0, 96, 64);
    }),
    sky: glasImage(`sky-${mood}-${home}`, 384, 216, (g) => {
      const s = home ? a.home : a.page;
      g.scale(0.25, 0.25);
      const f = g.createLinearGradient(0, 0, 0, 864);
      s.sky.forEach(([p, c]) => f.addColorStop(p, c));
      g.fillStyle = f;
      g.fillRect(0, 0, 1536, 864);
      for (const [x, y, w, h, c, o] of [...(s.glow ? [s.glow] : []), ...a.spots]) {
        g.save();
        g.translate(x * 15.36, y * 8.64);
        g.scale(1, h / w);
        const q = g.createRadialGradient(0, 0, 0, 0, 0, w);
        q.addColorStop(0, `rgba(${c},${o})`);
        q.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = q;
        g.fillRect(-w, -w, 2 * w, 2 * w);
        g.restore();
      }
    }),
  };
}

const GLAS_STYLE = `
/* ---------- v1.77: huset i 3D ---------- */
main.h3main { grid-template-columns:minmax(0,1fr) 340px; }
.h3scene { position:relative; min-height:0; border-radius:24px; border:1px solid var(--rim, var(--line)); background:var(--soft); }
.h3slot { position:absolute; inset:0; border-radius:23px; overflow:hidden; contain:strict; }
.h3seg { position:absolute; left:14px; top:14px; display:flex; gap:4px; padding:4px; border-radius:18px; background:rgba(16,28,42,.78); }
.h3seg button { min-height:44px; padding:0 18px; border:0; border-radius:14px; background:none; color:#fff; font:600 16px var(--bfont); cursor:pointer; }
.h3seg button.on { background:#fff; color:#14263a; } .h3seg button:focus-visible, .h3tog:focus-visible, .h3row:focus-visible, .h3all:focus-visible { outline:3px solid var(--val, #2f7fe0); outline-offset:2px; }
.h3msg { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); display:flex; flex-direction:column; gap:10px; align-items:center; text-align:center; width:max-content; max-width:min(420px, calc(100% - 32px)); padding:18px 22px; border-radius:18px; background:rgba(16,28,42,.86); color:#fff; font-size:16px; } .h3msg b { font-size:20px; } .h3wait { animation:h3wait .2s .35s both; } @keyframes h3wait { from { opacity:0; } } .h3msg .hbtn { background:#fff; color:#14263a; min-height:48px; padding:0 22px; }
.h3side { min-height:0; display:flex; flex-direction:column; } .h3card { flex:1; overflow-y:auto; scrollbar-width:thin; padding:14px; }
.h3card .chead { margin:0 4px 6px; } .h3card .chead.h3h2 { margin-top:14px; } .h3card h2 { font-size:20px; }
.h3list { display:flex; flex-direction:column; }
.h3row { display:flex; align-items:center; gap:12px; min-height:50px; padding:4px; border:0; border-radius:14px; background:none; color:var(--text); font:inherit; text-align:left; cursor:pointer; }
.h3list > * + * { border-top:1px solid var(--hair, var(--line)); border-radius:0; }
.h3two { display:flex; align-items:center; } .h3two .h3row { flex:1; min-width:0; padding-left:0; } .h3tog { flex:none; min-width:56px; min-height:52px; margin:0; padding:0 12px 0 4px; border:0; background:none; cursor:pointer; -webkit-tap-highlight-color:transparent; } .h3tog .h3i { box-shadow:inset 0 0 0 1.5px var(--hair, var(--line)); } .h3tog .h3i.on { box-shadow:none; } .h3tog:active .h3i { transform:scale(.92); }
.h3n { flex:1; min-width:0; display:flex; flex-direction:column; line-height:1.25; } .h3n b { font-size:16px; font-weight:600; } .h3n small { font-size:14px; color:var(--muted); } .h3n b, .h3n small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.h3go { --mdc-icon-size:20px; color:var(--muted); flex:none; }
.h3p, .h3i { width:40px; height:40px; flex:none; border-radius:50%; display:flex; align-items:center; justify-content:center; --mdc-icon-size:22px; }
.h3p { background:var(--pc); color:#fff; font-weight:700; } .h3p.away { background:none; border:2px solid var(--pc); color:var(--text); }
.h3i { background:var(--soft); color:var(--muted); } .h3i.on { background:#1f8f63; color:#fff; } .h3i.on.t-lyd { background:#2f7fe0; } .h3i.on.t-tv { background:#7a4fd0; } .h3i.on.t-lys { background:#c97712; } .h3i.on.t-robot { background:#d2503c; } .h3i.on.t-klipper { background:#4b8a2b; }
.h3all { display:flex; align-items:center; gap:4px; min-height:44px; padding:0 12px 0 4px; margin-bottom:8px; border:0; background:none; color:var(--text); font:600 16px var(--bfont); cursor:pointer; align-self:flex-start; border-radius:12px; }
.h3detail .htile { width:100%; } .h3vol { margin-top:14px; padding:0 4px; }
.h3right { margin-left:auto; display:flex; align-items:center; gap:20px; } .h3right .clock.small { margin-left:0; } .h3wx { font-weight:600; font-size:18px; color:var(--muted); }
.h3open { padding-left:14px; gap:8px; min-height:48px; }
@media (max-width: 900px) {
  main.h3main { grid-template-columns:minmax(0,1fr); } .h3scene { height:52vh; min-height:340px; } .h3card { overflow:visible; }
  .h3seg { left:10px; right:10px; top:10px; } .h3seg button { flex:1; padding:0 6px; } .h3right { gap:12px; } .h3right .h3wx { display:none; }
}
/* ---------- v1.86: robotkort ---------- */
main.robotmain { display:grid; grid-template-columns:minmax(0,1fr) minmax(320px, 440px); }
.rmscene { position:relative; min-height:0; display:flex; flex-direction:column; align-items:center; gap:6px; padding:14px; }
.rmslot { flex:1; min-height:0; width:100%; display:flex; justify-content:center; container-type:size; }
.rmplan { --rf:#f1ebe0; --rw:#e3e9ec; --wl:#3c4650; --mo:#fffdf9; --mk:#cbc1b0; --md:#5a646e; position:relative; width:min(100cqw, 100cqh * var(--ar)); aspect-ratio:var(--ar); margin:auto; touch-action:manipulation; }
.wrap.dark .rmplan { --rf:#2a3037; --rw:#27343c; --wl:#aeb8c2; --mo:#39414a; --mk:#56606b; --md:#12161a; }
.rmin { position:absolute; inset:0; } .turn .rmin { inset:auto; left:50%; top:50%; width:var(--b); height:var(--h); transform:translate(-50%,-50%) rotate(-90deg); }
.rmin > * { position:absolute; inset:0; width:100%; height:100%; display:block; }
.rmbase, .rmroute { pointer-events:none; } .rmplan.photo .rmbase:first-child { visibility:hidden; } .rmplan.photo .rmroom.on { fill-opacity:.16; } .rmplan.photo .rmdoor { stroke:var(--wl); stroke-opacity:.45; }
.rmfloor { fill:var(--rf); } .rmwet { fill:var(--rw); } .rmwall { fill:var(--wl); } .rmwin { fill:var(--card, #fff); stroke:var(--wl); stroke-width:.035; }
.rmdoor { fill:none; stroke:var(--mk); stroke-width:.03; }
.rmbase [class^="m-"] { fill:var(--mo); stroke:var(--mk); stroke-width:.025; }
.rmbase .m-trae { fill:#d9b98f; stroke:#b8946a; } .rmbase .m-plante { fill:#8fae86; stroke:#6f9166; } .rmbase .m-bloed, .rmbase .m-stol { fill:#c99a7c; stroke:#a87a5c; }
.rmbase .m-sofa { fill:#b9b7bf; stroke:#96949d; } .rmbase .m-pude { fill:#cbc9d0; stroke:none; } .rmbase .m-koek, .rmbase .m-koel, .rmbase .m-moerk, .rmbase .m-tv, .rmbase .m-plade { fill:var(--md); stroke:none; } .rmbase .m-koek { fill:#8a939b; } .rmbase .m-blus, .rmbase .m-tromle { fill:none; stroke:#aeb6bd; stroke-width:.03; }
.rmbase .m-trin { fill:none; stroke-dasharray:.08 .06; }
.wrap.dark .rmbase .m-trae { fill:#6b563d; stroke:#80694d; } .wrap.dark .rmbase .m-plante { fill:#476145; stroke:#5b7858; } .wrap.dark .rmbase :is(.m-bloed, .m-stol) { fill:#6e503f; stroke:#84614d; } .wrap.dark .rmbase .m-sofa { fill:#4d505b; stroke:#626572; } .wrap.dark .rmbase .m-pude { fill:#595c68; } .wrap.dark .rmbase .m-koek { fill:#4a535c; }
.rmroom { fill:var(--val, #2f6fd6); fill-opacity:0; stroke:var(--val, #2f6fd6); stroke-opacity:0; stroke-width:.05; cursor:pointer; outline:none; -webkit-tap-highlight-color:transparent; }
.rmroom.now { fill-opacity:.1; } .rmroom.on { fill-opacity:.3; stroke-opacity:1; } .rmroom:focus-visible { stroke-opacity:1; stroke-width:.08; }
.rmname { text-anchor:middle; dominant-baseline:central; font-family:var(--bfont); font-weight:600; fill:var(--text); stroke:var(--rf); stroke-width:.09; stroke-linejoin:round; paint-order:stroke; pointer-events:none; }
.rmbot { pointer-events:none; transition:transform 1.2s ease; } .rmbot[hidden] { display:none; }
.rmbody { fill:#fff; stroke:#20262c; stroke-width:.04; } .rmnose { fill:none; stroke:#d2503c; stroke-width:.045; stroke-linecap:round; stroke-linejoin:round; } .rmhalo { fill:var(--val, #2f6fd6); fill-opacity:0; } .rmbot.run .rmhalo { fill-opacity:.25; }
@media (prefers-reduced-motion: reduce) { .rmbot { transition:none; } }
.rmnote { min-height:20px; font-size:15px; color:var(--muted); text-align:center; }
.rmside { min-height:0; display:flex; flex-direction:column; gap:16px; overflow-y:auto; scrollbar-width:thin; }
.rmstat { font-size:24px; font-weight:600; line-height:1.25; } .rmstat.bad { color:#c8372d; } .rmsub { margin-top:4px; font-size:16px; color:var(--muted); }
.rmwear { display:flex; align-items:center; gap:8px; margin-top:10px; font-weight:600; font-size:16px; --mdc-icon-size:22px; } .rmwear ha-icon { color:#c97712; }
.rmside .hacts { display:flex; gap:10px; margin-top:16px; } .rmside .hbtn { min-height:48px; } .rmpicked { font-size:18px; font-weight:600; line-height:1.4; margin-bottom:16px; } .rmpicked.none { font-weight:400; color:var(--muted); }
.rmside .rbpass > span { width:80px; flex:none; margin:0; } .rmside .rbp { flex:1; min-width:0; min-height:48px; padding:8px 4px; white-space:nowrap; } .rmside .rbp.on { background:var(--val); border-color:var(--val); color:var(--on, #fff); }
@media (max-width: 900px) { main.robotmain { grid-template-columns:minmax(0,1fr); } .rmslot { container-type:normal; } .rmplan { width:100%; } .rmside { overflow:visible; } }
/* ---------- v1.70: glas (standard). style: "glow" giver det gamle udseende, "flat" det helt enkle. ----------
   Alt er stillestående: ingen sløring (backdrop-filter), ingen animation. Baggrund (--sky) og kortenes skær (--glb) er
   små, færdigtegnede billeder fra glasArt, så en lille kiosk-pc ikke skal regne farveovergange ved hver tegning.
   .glas = farver og glasflader på alle skærme. .vid = layout til brede, liggende skærme. */
.wrap.glas { --h1:88px; --h2:40px; --h3:24px; --t:18px; --s:15px; --line:var(--hair); --softline:var(--hair); --shadow:none; }
.wrap.glas.dag { --text:#14263a; --muted:#2f4a64; --val:#1f5fbf; --accent:#d9962a; --accentbg:rgba(255,226,160,.6); --card:#ffffff; --card2:#edf2f7; --soft:rgba(255,255,255,.5); --hair:rgba(20,55,95,.16); --bad:#c0322f; --good:#1f7f49; --on:#fff; --solid:#f3f8fc;
  --gl:var(--glb, linear-gradient(135deg,rgba(255,255,255,.72) 0,rgba(255,255,255,.34) 34%,rgba(255,255,255,.24) 62%,rgba(255,255,255,.46) 100%)); --rim:rgba(255,255,255,.95);
  --in:inset 0 1.5px 0 #fff,inset 1.5px 0 0 rgba(255,255,255,.75),inset 0 -1px 0 rgba(255,255,255,.55); --drop:0 6px 16px rgba(15,40,75,.14);
  background:var(--sky, linear-gradient(180deg,#a3c7e6 0,#c3daec 45%,#a9c3da 100%)); }
.wrap.glas.aften { --text:#fff3e6; --muted:#e6d3d6; --val:#ffb068; --accent:#ffb068; --accentbg:rgba(255,176,104,.18); --card:#3b3357; --card2:#2b2645; --soft:rgba(255,255,255,.1); --hair:rgba(255,220,200,.16); --bad:#ffa79c; --good:#7fdca4; --on:#14263a; --solid:#352f52;
  --gl:var(--glb, linear-gradient(135deg,rgba(255,225,215,.24) 0,rgba(255,210,210,.09) 34%,rgba(255,210,210,.05) 62%,rgba(255,215,205,.13) 100%)); --rim:rgba(255,220,200,.42);
  --in:inset 0 1.5px 0 rgba(255,235,220,.5),inset 1.5px 0 0 rgba(255,230,215,.24); --drop:0 6px 16px rgba(10,10,30,.26);
  background:var(--sky, linear-gradient(180deg,#2a2f58 0,#26304f 40%,#0d1626 100%)); }
.wrap.glas.nat { --text:#eef5fb; --muted:#b4c7d8; --val:#8fc2ff; --accent:#f0c469; --accentbg:rgba(240,196,105,.16); --card:#1b3348; --card2:#12263a; --soft:rgba(255,255,255,.08); --hair:rgba(170,210,245,.15); --bad:#ff9a8f; --good:#6fd79b; --on:#14263a; --solid:#17304a;
  --gl:var(--glb, linear-gradient(135deg,rgba(190,225,255,.21) 0,rgba(170,210,250,.08) 34%,rgba(170,210,250,.04) 62%,rgba(180,215,250,.12) 100%)); --rim:rgba(185,220,250,.34);
  --in:inset 0 1.5px 0 rgba(215,235,255,.42),inset 1.5px 0 0 rgba(200,228,255,.2); --drop:0 6px 16px rgba(0,0,0,.24);
  background:var(--sky, linear-gradient(180deg,#12304a 0,#0f2235 40%,#081320 100%)); }

/* glasflader */
.wrap.glas .card, .wrap.glas .cweek, .wrap.glas .hsec { background:var(--gl); border:1px solid var(--rim); border-radius:24px; box-shadow:var(--in),var(--drop); }
.wrap.glas:not(.vid) header.top { background:var(--gl); border:1px solid var(--rim); border-radius:24px; box-shadow:var(--in),var(--drop); }
.wrap.glas .cweek.now { border:2px solid var(--text); }
.wrap.glas .card .card { box-shadow:none; }
.wrap.glas .back, .wrap.glas header .pill:not(.on), .wrap.glas header.top .qchip-top, .wrap.glas header.top .wchip { background:var(--gl); border:1px solid var(--rim); border-radius:999px; box-shadow:var(--in); color:var(--text); }
.wrap.glas .modal { background:var(--solid); border:1px solid var(--rim); border-radius:24px; box-shadow:0 20px 60px rgba(0,0,0,.3); }
.wrap.glas .modal.ciwiz, .wrap.glas .modal.rwmodal { border-top:6px solid var(--pc); }
.wrap.glas .card.msg { background:var(--gl); border-color:var(--rim); }
.wrap.glas .tile, .wrap.glas .spk, .wrap.glas .estat { background:var(--soft); border-color:var(--hair); border-radius:16px; }
.wrap.glas .cday, .wrap.glas .uitem, .wrap.glas .chtask { border-color:var(--hair); }
.wrap.glas h2 { color:var(--text); }
.wrap.glas .eyebrow { letter-spacing:0; font-weight:500; }
.wrap.glas .batbar { background:var(--hair); }
.wrap.glas .fact.warn { background:none; } .wrap.glas .fact.warn b, .wrap.glas .fact.warn ha-icon, .wrap.glas .hdiff b { color:var(--bad); }
.wrap.glas .chart.usechart .bar i { background:color-mix(in srgb,var(--val) 70%,transparent); }
.wrap.glas .bar i { border-radius:4px 4px 0 0; }
.wrap.glas .hbtn { border-radius:16px; border-color:var(--hair); background:var(--soft); }
.wrap.glas .hbtn.go { background:var(--text); color:var(--on); border-color:var(--text); }
.wrap.glas .hico, .wrap.glas .chico { background:var(--soft); }
.wrap.glas .hstat { background:none; border:0; }
.wrap.glas .chbox:not(.on), .wrap.glas .chrow .cibox { background:var(--soft); }
.wrap.glas .clock { color:var(--text); }
.wrap.glas .chlist [hidden] { display:none; }
/* mørk himmel: lysere navne og grønt, mørk skrift på de lyse markeringer */
.wrap.glas.dark { color-scheme:dark; }
.wrap.glas.dark .chby, .wrap.glas.dark .wkname { color:color-mix(in srgb, var(--nc) 50%, #fff) !important; }
.wrap.glas.dark .hello { color:color-mix(in srgb, var(--pc) 50%, #fff) !important; }
.wrap.glas.dark .tbhead { color:color-mix(in srgb, var(--pc) 45%, #fff); }
.wrap.glas .pos.home, .wrap.glas .cist, .wrap.glas .ystat.ok, .wrap.glas .chrow.done .chico, .wrap.glas .kgchip.in ha-icon, .wrap.glas .kgpill ha-icon { color:var(--good); }
.wrap.glas.dark .mctl.mplay, .wrap.glas.dark .mkind button.on, .wrap.glas.dark .mtbtn.pri, .wrap.glas.dark .radio.on, .wrap.glas.dark .mini.mparty, .wrap.glas.dark .rbroom.on { color:var(--on); }
.wrap.glas input::placeholder, .wrap.glas textarea::placeholder { color:var(--muted); opacity:1; }
/* bundbjælken er én samlet glasflade */
.wrap.glas .dock { gap:8px; background:var(--gl); border:1px solid var(--rim); border-radius:24px; box-shadow:var(--in),var(--drop); padding:6px; }
.wrap.glas .dbtn, .wrap.glas .dbtn:hover { background:none; border:0; box-shadow:none; min-height:52px; border-radius:16px; }
.wrap.glas .dbtn ha-icon { color:var(--muted); }
.wrap.glas .dbtn.on, .wrap.glas .dbtn.on:hover { background:var(--text); color:var(--on); } .wrap.glas .dbtn.on ha-icon { color:var(--on); }
/* jul og nytår er kun pynt øverst; himlen følger stadig dagen */
.wrap.glas.xmas header.top::after { opacity:.55; } .wrap.glas.xmas.dark header.top::after { opacity:.4; }
.wrap.glas.ny header.top { border-top:0; }
.wrap.glas.ny header.top::after { content:""; position:absolute; left:30px; right:30px; top:4px; height:24px; pointer-events:none; opacity:.8; background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='24'><g fill='%23d9a93a'><path d='M20 4l1.6 4.8 4.8 1.6-4.8 1.6-1.6 4.8-1.6-4.8-4.8-1.6 4.8-1.6z'/><path d='M112 10l1.2 3.4 3.4 1.2-3.4 1.2-1.2 3.4-1.2-3.4-3.4-1.2 3.4-1.2z'/><circle cx='66' cy='7' r='1.8'/><circle cx='150' cy='6' r='1.4'/></g></svg>") repeat-x; }

/* ---------- brede, liggende skærme ---------- */
.wrap.vid { padding:16px 24px; gap:16px; }
.wrap.vid main { gap:16px; }
.wrap.vid .card { padding:16px 24px; }
.wrap.vid .chead { margin-bottom:8px; }
.wrap.vid h2 { font-size:var(--h3); line-height:1.2; }
.wrap.vid:not(.p-home) header { height:48px; flex:none; }
.wrap.vid .ptitle, .wrap.vid .clock.small { font-size:var(--h2); line-height:1; }
.wrap.vid .clock.small { position:relative; top:4px; }
.wrap.vid .back { height:48px; padding-right:20px; }
.wrap.vid .circle { font-size:var(--h3); }
/* toppen */
.wrap.vid header.top { position:relative; background:none; border:0; box-shadow:none; padding:16px 8px 0; gap:24px; height:128px; flex:none; align-items:center; flex-wrap:nowrap; }
.wrap.vid header.top .clock { font-size:var(--h1); letter-spacing:-.03em; font-weight:700; }
.wrap.vid header.top .date { border:0; padding:0; font-size:var(--h3); gap:4px; white-space:nowrap; }
.wrap.vid .hw { margin-left:auto; flex:none; cursor:pointer; border-radius:16px; }
.wrap.vid .hw:focus-visible { outline:3px solid var(--accent); outline-offset:6px; }
.wrap.vid .hw .wrow { gap:24px; flex-wrap:nowrap; }
.wrap.vid .hw .wtemp { font-size:var(--h2); line-height:1; }
.wrap.vid .hw .wicon { --mdc-icon-size:48px; color:var(--text); }
.wrap.vid .hw .wnow { gap:12px; }
.wrap.vid .hw .wdesc { white-space:nowrap; }
.wrap.vid .hw .wdays { display:flex; flex:none; gap:16px; margin:0; }
.wrap.vid .hw .wday { background:none; border:0; padding:0; min-width:56px; gap:0; }
.wrap.vid .hw .wday ha-icon { color:var(--text); --mdc-icon-size:28px; }
.wrap.vid .hw .wsub:nth-child(n+3) { display:none; }
.wrap.vid header.top.f1 .wday:nth-child(3), .wrap.vid header.top.f2 .wdays, .wrap.vid header.top.f3 .hw .wdesc { display:none; }
.wrap.vid header.top.f4 .date span { display:none; } .wrap.vid header.top.f4 { gap:14px; }
.wrap.vid header.top .bannerrow { flex:none; display:flex; gap:8px; }
.wrap.vid header.top .bannerrow:empty { display:none; }
.wrap.vid header.top .tquick { gap:8px; flex:none; margin:0; }
.wrap.vid header.top .qchip-top, .wrap.vid header.top .wchip { height:56px; padding:0 20px 0 12px; gap:8px; }
.wrap.vid header.top .qchip-top > ha-icon, .wrap.vid header.top .cdchip .cdico { background:none; box-shadow:none; border:0; color:var(--text); }
.wrap.vid header.top .wchip b, .wrap.vid header.top .qchip-top b { font-size:var(--t); font-weight:700; color:var(--text); }
/* i dag */
.wrap.vid .prow { background:none; border:0; border-top:1px solid var(--hair); border-radius:0; padding:12px 0; grid-template-columns:104px minmax(0,1fr); align-items:center; }
.wrap.vid .prow:first-child { border-top:0; } .wrap.vid .people { gap:0; }
.wrap.vid .people.tight .prow { padding-top:5px; padding-bottom:5px; }
.wrap.vid .prow .pname { color:var(--text); font-size:var(--t); display:flex; align-items:center; gap:8px; }
.wrap.vid .pkids { display:flex; flex-wrap:wrap; gap:6px 20px; padding:10px 0 4px; border-top:1px solid var(--hair); } .wrap.vid .pkids .pstars { display:flex; flex-wrap:nowrap; align-items:center; margin:0; } .wrap.vid .pkids .cist { margin-left:2px; }
.wrap.vid .pkids .pname { color:var(--text); font-size:var(--s); font-weight:700; display:flex; align-items:center; gap:8px; white-space:nowrap; } .wrap.vid .prow.pnone { display:block; color:var(--muted); font-size:var(--t); }
.wrap.vid .pname::before { content:""; flex:none; width:12px; height:12px; border-radius:50%; background:var(--pc); }
.wrap.vid .pitems > * { background:none; border:0; padding:0; font-size:var(--t); } .wrap.vid .pitems > .none { font-size:var(--s); }
.wrap.vid .pitems b { font-weight:600; color:var(--muted); margin-right:6px; }
.wrap.vid .msgadd { background:var(--soft); border:0; border-radius:16px; margin-bottom:8px; }
.wrap.vid .card .banner { flex:none; font-size:var(--h3); justify-content:flex-start; margin:0 0 8px; }
.wrap.vid .card .banner.bquote { font-size:var(--s); font-weight:500; color:var(--muted); margin:0 0 10px; }
/* citat og besked står fast; er der mange aftaler, ruller kun listen med dagens aftaler */
.wrap.vid.p-home .people { flex:1 1 auto; min-height:96px; scrollbar-width:thin; scrollbar-color:var(--muted) transparent; overscroll-behavior:contain; touch-action:pan-y; }
.wrap.vid.p-home .msg, .wrap.vid.p-home .msgadd { flex:none; }
.wrap.vid .card .banner.bquote ha-icon { --mdc-icon-size:20px; }
.wrap.vid .card .banner[hidden] { display:none; }
.wrap.vid.p-home .col > .card.grow { position:relative; }
.wrap.vid .pdown { position:absolute; right:16px; bottom:10px; width:32px; height:32px; border-radius:50%; background:var(--text); color:var(--on); display:flex; align-items:center; justify-content:center; pointer-events:none; --mdc-icon-size:22px; } .wrap.vid .pdown[hidden] { display:none; }
/* næste dage */
.wrap.vid .uitem { grid-template-columns:72px minmax(0,1fr) auto auto; border-radius:0; padding-top:7px; padding-bottom:7px; }
.wrap.vid .uitem.special { background:none; color:inherit; }
.wrap.vid .uday { white-space:nowrap; font-size:var(--t); }
.wrap.vid .utitle, .wrap.vid .chname, .wrap.vid .chname b, .wrap.vid .chname s { font-size:var(--t); }
.wrap.vid .ubadges > * { width:24px; height:24px; }
.wrap.vid.p-home .mini-price { flex:0 0 156px; display:grid; grid-template:auto minmax(0,1fr) / auto minmax(0,1fr); gap:8px 20px; padding-top:12px; padding-bottom:12px; } .wrap.vid .mini-price .pbig.sm { font-size:var(--h2); }
.wrap.vid .mini-price .chead { margin:0; align-self:center; } .wrap.vid .mini-price .mp-row { margin:0; align-items:center; } .wrap.vid .mini-price .chart { grid-column:1 / -1; }
/* arbejde (under Fælles opgaver) */
.wrap.vid .workcard { padding:12px 24px; } .wrap.vid .wkc { background:var(--soft); min-height:48px; }
/* musik: luft nok til Party-hjørnet og lange titler, uden at venstre side skal rulles */
.wrap.vid main.musicmain .col { gap:12px; }
.wrap.vid main.musicmain .nowcard, .wrap.vid main.musicmain .nowcard ~ .card { padding:10px 20px; }
.wrap.vid main.musicmain .nowcard .chead, .wrap.vid main.musicmain .nowcard ~ .card .chead { margin-bottom:6px; }
.wrap.vid main.musicmain .now { align-items:center; }
.wrap.vid main.musicmain .cover { width:112px; height:112px; flex-basis:112px; }
.wrap.vid main.musicmain .ntitle { font-size:var(--h3); line-height:1.15; -webkit-line-clamp:1; display:-webkit-box; -webkit-box-orient:vertical; overflow:hidden; padding-bottom:2px; }
.wrap.vid main.musicmain .nartist { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px; }
.wrap.vid main.musicmain .spk { padding:6px 12px; border:1px solid var(--hair); } .wrap.vid main.musicmain .spk.sel { padding:6px 12px; border-color:var(--val); }
.wrap.vid main.musicmain .pcbox { width:96px; height:96px; } .wrap.vid main.musicmain .pcq small { display:none; }
.wrap.vid main.musicmain .nowcard, .wrap.vid main.musicmain .nowcard ~ .card:last-child { flex:1 0 auto; }
/* kalender */
.wrap.vid .cweek { padding:12px 16px; } .wrap.vid .cgrid:not(.t2) .cev { grid-template-columns:98px minmax(0,1fr) auto; } .wrap.vid .cgrid:not(.t2) .cday { grid-template-columns:58px minmax(0,1fr); }
.wrap.vid .cdl { white-space:nowrap; }
.wrap.glas .cwmodal .cweek { background:none; border:0; box-shadow:none; padding:0; } .wrap.vid .cwmodal .cev { grid-template-columns:98px minmax(0,1fr) auto; } .wrap.vid .cwmodal .cday { grid-template-columns:64px minmax(0,1fr); }
.wrap.vid .hci { height:48px; padding-top:0; padding-bottom:0; border-radius:999px; }
/* fælles opgaver */
.wrap.vid .chlist.tight .chrow { padding-top:2px; padding-bottom:2px; }
/* energi */
.wrap.vid .pricecard .pbig { font-size:var(--h1); letter-spacing:-.03em; } .wrap.vid .pricecard .pbig small { font-size:var(--h3); letter-spacing:0; }
.wrap.vid .pstat { background:none; padding:0; border:0; } .wrap.vid .pstats, .wrap.vid .ustats { gap:8px 32px; }
.wrap.vid .bigv { color:var(--text); font-size:var(--h2); }
.wrap.vid .carbat > div:nth-child(n+2) .bigv { font-size:var(--h3); line-height:40px; }
.wrap.vid main.energymain .ecol .carbat { gap:32px; margin-bottom:0; } .wrap.vid main.energymain .heatcard .carbat { gap:18px; }
.wrap.vid main.energymain .ecol .batbar { height:8px; margin:8px 0; } .wrap.vid .batbar b { top:-4px; height:16px; }
.wrap.vid .batsub { display:none; }
.wrap.vid main.energymain .ecol .facts { gap:0 24px; grid-template-columns:1.35fr 1fr; grid-auto-rows:auto; flex:0 0 auto; }
.wrap.vid main.energymain .heatcard .facts { grid-template-columns:1fr 1.35fr; }
.wrap.vid main.energymain .ecol .fact { background:none; border:0; border-top:1px solid var(--hair); border-radius:0; padding:6px 0; gap:12px; } .wrap.vid main.energymain .ecol .fact:nth-child(-n+2) { border-top:0; }
.wrap.vid .ecol .fact > div { line-height:1.2; } .wrap.vid .ecol .fact b { white-space:nowrap; }
.wrap.vid main.energymain .ecol > .card { padding:16px 24px; }
.carheat { align-self:center; white-space:nowrap; } .carheat:disabled { opacity:.5; cursor:default; } .wrap.vid main.energymain .hbtn.carheat { padding:8px; margin-top:6px; }
.wrap.vid main.energymain .hacts { display:grid; grid-template-columns:1.5fr 1fr; } .wrap.vid main.energymain .hbtn { white-space:nowrap; padding:12px 8px; }
`;

// v1.70: glas-udseendet bruger fem faste skriftstørrelser (15, 18, 24, 40 og 88) og ingen versaler.
// Kalenderens tætte trin og de små bogstav-mærker beholder deres egne mål.
const glasSize = (n) => (n < 17 ? 15 : n < 22 ? 18 : n < 32 ? 24 : n < 56 ? 40 : n);
const GLAS_BASE = STYLE.replace(/([^{}]*)\{([^{}]*)\}/g, (all, sel, body) =>
  /\.cgrid\.t|\.dot\b|\.badge|\.count|\.cdlage|\.cb\b|\.wk|\.yw|\.pc[bq]/.test(sel) ? all
    : `${sel}{${body
        .replace(/(font(?:-size)?:[^;]*?)(\d+(?:\.\d+)?)px/g, (x, a, n) => `${a}${glasSize(Number(n))}px`)
        .replace(/text-transform:uppercase/g, "text-transform:none")}}`);

/* v1.82: den store vægskærm følger telefonens rolige stil: himmel kun øverst, ensfarvede kort, vægt 400/500 og én accent.
   Ingen gennemsigtige kort, skygger, sløring eller animation, så en lille kiosk-pc har mindst muligt at tegne. */
let vidCss = "";
const vidStyle = () => (vidCss = vidCss || (GLAS_BASE + GLAS_STYLE).replace(/(font(?:-weight)?:\s*)[6-9]\d\d\b/g, "$1500") + VID_STYLE);
const VID_STYLE = `
.wrap.glas.vid { --h2:36px; --h3:22px; --in:0 0 #0000; --drop:0 0 #0000; --shadow:none; --gl:var(--card); --rim:var(--hair); --solid:var(--card); --card2:var(--card); --r:16px; --ri:10px; }
.wrap.glas.vid.dag { --page:#f4f5f6; --card:#fff; --soft:#f1f2f4; --text:#191a1c; --muted:#4d5055; --hair:rgba(25,26,28,.1); --val:#1f5f9e; --on:#fff; --accent:#a86a08; --accentbg:#f8efdc; --good:#1c7a45; --bad:#b42f2c; --sk1:#a9cdea; --sk2:#cfe2f0; --veil:rgba(255,255,255,.6); --b0:#c3c7cc; --blo:#4c9c70; --bhi:#c2574f; }
.wrap.glas.vid.aften, .wrap.glas.vid.nat { --page:#131416; --card:#1c1d20; --soft:#27282c; --text:#ededed; --muted:#a6a7ac; --hair:rgba(237,237,237,.11); --val:#8ab8e6; --on:#131416; --accent:#e3b35a; --accentbg:#2e2920; --good:#6cc795; --bad:#f0928a; --sk1:#1b2c47; --sk2:#1a2536; --veil:rgba(28,29,32,.6); --b0:#5b5d64; --blo:#5fae84; --bhi:#c9675f; }
.wrap.glas.vid.dag.grey { --sk1:#b7c6d2; --sk2:#d5dde3; } .wrap.glas.vid.dark.grey { --sk1:#232a34; --sk2:#1d2229; }
.wrap.glas.vid { background:linear-gradient(180deg, var(--sk1), var(--page) 160px) var(--page); }
.wrap.glas.vid.p-home { background:linear-gradient(180deg, var(--sk1), var(--sk2) 150px, var(--page) 330px) var(--page); }
/* solopgang og solnedgang (75 minutter hver) farver hele siden; ved gråvejr bliver himlen grå */
.wrap.glas.vid.morgen:not(.grey) { --card:#fffcf8; --soft:#f6f0ea; --hair:rgba(70,40,25,.12); --page:#f3dcd3; background:linear-gradient(180deg,#9db9e0 0,#d3c5dc 55px,#f6cdbd 110px,#fbdcb4 170px,#f7e3d2 420px,#f3dcd3 100%) var(--page); }
.wrap.glas.vid.aften:not(.grey) { --card:#251f2b; --soft:#322a38; --hair:rgba(255,225,205,.13); --veil:rgba(37,31,43,.62); --page:#1c1827; background:linear-gradient(180deg,#232b54 0,#4b3a69 50px,#8a4766 100px,#b55a4a 150px,#74404f 300px,#33233a 620px,#1c1827 100%) var(--page); }
.wrap.glas.vid.aften:not(.grey) header { --muted:#e8dbe0; }
.wrap.vid :is(b, strong, h1, h2, h3) { font-weight:500; }
/* flader */
.wrap.glas.vid .card, .wrap.glas.vid .cweek, .wrap.glas.vid .hsec, .wrap.glas.vid .dock, .wrap.glas.vid .modal { border-radius:var(--r); }
.wrap.glas.vid .cweek.now { border:2px solid var(--val); }
.wrap.glas.vid .tile, .wrap.glas.vid .spk, .wrap.glas.vid .estat, .wrap.glas.vid .htile { background:var(--soft); border-color:transparent; border-radius:12px; box-shadow:none; }
.wrap.glas.vid .hico, .wrap.glas.vid .chico { background:none; border:0; box-shadow:none; }
.wrap.glas.vid .back, .wrap.glas.vid header .pill:not(.on), .wrap.glas.vid header.top .qchip-top, .wrap.glas.vid header.top .wchip { background:var(--veil); border:0; border-radius:12px; }
.wrap.glas.vid .hbtn { border-radius:var(--ri); } .wrap.glas.vid .hbtn.go { background:var(--val); border-color:var(--val); color:var(--on); }
.wrap.glas.vid .circle { border-radius:16px; box-shadow:none; }
.wrap.glas.vid .dbtn { border-radius:12px; } .wrap.glas.vid .dbtn.on, .wrap.glas.vid .dbtn.on:hover { background:var(--soft); color:var(--val); } .wrap.glas.vid .dbtn.on ha-icon { color:var(--val); }
/* toppen */
.wrap.vid header.top .clock { font-weight:500; letter-spacing:-.02em; }
.wrap.vid header.top > *:not(.skystars) { position:relative; }
.wrap.vid .skystars { position:absolute; left:0; top:-12px; width:100%; height:44px; pointer-events:none; }
.wrap.vid .wart { flex:none; width:92px; height:78px; margin:-8px 0; } .skyart { display:block; width:100%; height:100%; }
.wrap.glas.vid .hello { color:var(--text) !important; }
/* i dag */
.wrap.glas.vid.p-home .card.msg { background:none; border:0; padding:4px 0 8px; min-height:44px; } .wrap.glas.vid .msg ha-icon { color:var(--muted); }
.wrap.vid .prow .pitems { display:flex; flex-direction:column; align-items:flex-start; gap:2px; }
.wrap.glas.vid .card h2 { color:var(--text) !important; }
.wrap.glas.vid.p-person .card.msg { background:var(--soft); border-color:transparent; }
.wrap.vid .pitems > *, .wrap.vid .pitems b, .wrap.vid .utitle, .wrap.vid .chname, .wrap.vid .chname b { font-weight:400; }
/* elpris */
.wrap.glas.vid :is(.pchart, .minichart) .bar i { background:var(--b0); } .wrap.glas.vid :is(.pchart, .minichart) .bar.lo i { background:var(--blo); } .wrap.glas.vid :is(.pchart, .minichart) .bar.hi i { background:var(--bhi); }
.wrap.glas.vid .chart.usechart .bar i, .wrap.glas.vid .chart.usechart.waterchart .bar i { background:color-mix(in srgb, var(--val) 60%, var(--card)); opacity:1; }
`;

// v1.66: pauseskærmens eget udseende (ligger i sin egen shadow-DOM over hele siden).
const SAVER_STYLE = `
:host { all:initial; }
.sv { position:fixed; inset:0; z-index:2147483600; background:#000; color:#fffafa; cursor:none; outline:0; opacity:0; transition:opacity .35s ease; will-change:opacity; touch-action:none; user-select:none; -webkit-user-select:none;
  display:flex; align-items:center; justify-content:center; font-family:'FT Saver',-apple-system,system-ui,sans-serif; text-align:center; overflow:hidden; }
/* v1.68: tavlen toner langsomt til sort, og først derefter kommer uret. Ved tryk forsvinder det hurtigt igen. */
.sv.on { opacity:1; transition:opacity 1.5s ease; }
.sv .in { opacity:0; }
.sv.on .in { opacity:var(--lys, 1); transition:opacity .8s ease 1.3s; }
.sv:not(.on) .in { opacity:var(--shown, 0); }
.in { position:relative; width:86vw; }
/* Kolon står fast midt på skærmen; timer og minutter vokser udad på hver sin side. */
.t { display:grid; grid-template-columns:1fr auto 1fr; font-weight:500; font-size:min(23vw, 39vh); line-height:.95; letter-spacing:-.035em; font-variant-numeric:lining-nums tabular-nums; }
.t span:first-child { text-align:right; }
.t span:last-child { text-align:left; }
.t i { font-style:normal; position:relative; top:-.065em; left:-.0025em; letter-spacing:0; margin:0 -.0175em; }
.d { font-weight:500; font-size:max(18px, min(2.1vw, 3.6vh)); letter-spacing:0; margin-top:2.6vh; opacity:.72; }
.m { position:absolute; top:100%; left:0; right:0; margin-top:9vh; display:flex; justify-content:center; gap:6vw; }
.s { min-width:0; display:flex; flex-direction:column; gap:.6vh; }
.s:not(:only-child) { flex:0 0 auto; max-width:39vw; }
.s b, .s span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.s b { font-weight:500; font-size:max(20px, min(2.3vw, 4vh)); line-height:1.25; }
.s span { font-weight:500; font-size:max(16px, min(1.5vw, 2.7vh)); line-height:1.3; opacity:.72; }
.s small { font-weight:500; font-size:max(13px, min(1vw, 1.8vh)); opacity:.55; }
/* Natten: alt lyser lige svagt, ellers forsvinder de små linjer. */
.nat .d, .nat .s span, .nat .s small { opacity:1; }
@media (prefers-reduced-motion: reduce) { .sv, .sv.on, .sv.on .in { transition:none; } }
`;

// v1.79: telefon (op til 600 px). Lægges kun oven på de andre regler på smalle skærme, så vægskærmen ikke berøres.
/* v1.81: telefonen har sin egen, rolige flade: ensfarvede kort, én accent, vægt 400/500 og størrelserne 12/14/16/20/24/28/48.
   Grundstilen omsættes én gang, så alle undersider følger de samme trin. Andre skærme bruger den ikke. */
const fonSize = (n) => (n < 13 ? 12 : n < 15 ? 14 : n < 19 ? 16 : n < 22.5 ? 20 : n < 27 ? 24 : n < 38 ? 28 : 48);
let fonCss = "";
const fonStyle = () => (fonCss = fonCss || (STYLE + GLAS_STYLE).replace(/([^{}]*)\{([^{}]*)\}/g, (all, sel, body) =>
  `${sel}{${body
    .replace(/(font(?:-size)?:[^;]*?)(\d+(?:\.\d+)?)px/g, (x, a, n) => (/\.(y(mon|item|arct|cm|cw|cntt|none)|wtl|whl)\b/.test(sel) ? x : `${a}${fonSize(Number(n))}px`))
    .replace(/(font(?:-weight)?:\s*)[6-9]\d\d\b/g, "$1500")
    .replace(/text-transform:uppercase/g, "text-transform:none")
    .replace(/letter-spacing:[^;]+/g, "letter-spacing:0")}}`) + FON_STYLE);
const FON_STYLE = `
.wrap.glas.fon { --hfont:var(--bfont); --in:0 0 #0000; --drop:0 0 #0000; --shadow:none; --gl:var(--card); --rim:var(--hair); --solid:var(--card); --card2:var(--card); --line:var(--hair); --softline:var(--hair); --r:16px; --ri:8px; }
.wrap.glas.fon.dag { --page:#f4f5f6; --card:#fff; --soft:#f1f2f4; --text:#191a1c; --muted:#4d5055; --hair:rgba(25,26,28,.1); --val:#1f5f9e; --on:#fff; --accent:#a86a08; --accentbg:#f8efdc; --good:#1c7a45; --bad:#b42f2c; --sk1:#a9cdea; --sk2:#cfe2f0; }
.wrap.glas.fon.dag.morgen { --sk1:#b9cde4; --sk2:#e9dfdc; }
.wrap.glas.fon.aften, .wrap.glas.fon.nat { --page:#131416; --card:#1c1d20; --soft:#27282c; --text:#ededed; --muted:#a6a7ac; --hair:rgba(237,237,237,.11); --val:#8ab8e6; --on:#131416; --accent:#e3b35a; --accentbg:#2e2920; --good:#6cc795; --bad:#f0928a; --sk1:#1b2c47; --sk2:#1a2536; }
.wrap.glas.fon.aften { --sk1:#2f3156; --sk2:#262a42; }
.wrap.fon { --fsb:max(env(safe-area-inset-bottom, 0px), var(--safe-area-inset-bottom, 0px)); --fnavh:calc(68px + var(--fsb)); height:auto; min-height:100vh; min-height:100dvh; overflow:visible; gap:12px; isolation:isolate; background:var(--page) !important;
  padding:calc(12px + var(--ftop, 0px)) 16px calc(var(--fnavh) + 16px); -webkit-tap-highlight-color:transparent; font-size:16px; line-height:1.35; }
.wrap.fon.fmus { padding-bottom:calc(var(--fnavh) + 80px); }
.wrap.fon::before { content:""; position:fixed; inset:0; z-index:-2; background:var(--page); }
.fsky { position:absolute; z-index:-1; top:0; left:0; right:0; height:calc(340px + var(--ftop, 0px)); overflow:hidden; pointer-events:none; background:linear-gradient(180deg, var(--sk1), var(--sk2) 55%, var(--page)); }
.dag > .fsky.grey { --sk1:#b7c6d2; --sk2:#d5dde3; } .dark > .fsky.grey { --sk1:#232a34; --sk2:#1d2229; }
.skystars { position:absolute; right:0; top:var(--ftop, 0px); }
.fsafe { position:absolute; visibility:hidden; width:0; height:max(env(safe-area-inset-top, 0px), var(--safe-area-inset-top, 0px)); }
.wrap.fon :is(b, strong, h1, h2, h3) { font-weight:500; }
.wrap.fon h2 { font-size:20px; line-height:1.25; letter-spacing:0; }
.wrap.fon button { font-family:inherit; touch-action:manipulation; }
.wrap.fon button:active { filter:brightness(.94); }
.wrap.fon :focus-visible { outline:2px solid var(--val); outline-offset:2px; }
.wrap.fon .badge { width:24px; height:24px; flex:none; border-radius:50%; background:var(--pc); color:#fff; font-weight:500; font-size:12px; display:grid; place-items:center; padding:0; box-shadow:none; }
/* flader */
.wrap.glas.fon .card, .wrap.glas.fon .cweek, .wrap.glas.fon .hsec { border-radius:var(--r); padding:16px; }
.wrap.fon main { gap:12px; } .wrap.fon main .col { gap:12px; } .wrap.fon .wweek { margin-top:0; }
.wrap.fon .chead { margin-bottom:8px; gap:4px 12px; }
.wrap.fon .chead .sub { font-size:14px; }
.wrap.fon .fmain .card { margin:0; min-width:0; }
.wrap.fon main.fmain { display:flex; flex-direction:column; gap:12px; flex:none; }
/* toppen */
.wrap.fon header.fhead { display:flex; flex-wrap:nowrap; align-items:center; justify-content:space-between; gap:12px; padding:0 4px; background:none; border:0; box-shadow:none; min-height:56px; }
.fhead h1 { margin:0; font:500 28px/1.15 var(--bfont); }
.fhead span { color:var(--muted); font-size:16px; }
.fhead > b { font-size:16px; font-weight:400; color:var(--muted); }
.fwx { display:flex; flex-direction:column; align-items:flex-end; justify-content:center; min-height:56px; min-width:56px; padding:0; border:0; background:none; color:var(--text); text-align:right; }
.fwx b { font-size:28px; line-height:1.15; font-variant-numeric:tabular-nums; }
.wrap.fon header:not(.fhead) { display:flex; flex-wrap:wrap; align-items:center; gap:4px 8px; min-height:56px; }
.wrap.fon header .clock.small { display:none; }
.wrap.glas.fon .back { min-height:44px; padding:0 12px 0 4px; margin-left:-4px; border:0; background:none; border-radius:var(--ri); font-size:16px; color:var(--val); }
.wrap.glas.fon .back.h3open { padding:0 8px; margin:0; }
.wrap.fon .ptitle { margin:0; font-size:28px; line-height:1.15; }
.wrap.fon.p-person header .date { flex:1; text-align:left; align-items:flex-start; font-size:14px; }
.wrap.fon.p-person header .banner { flex:1 0 100%; margin:0; padding:0 4px; justify-content:flex-start; text-align:left; font-size:16px; line-height:1.35; color:var(--muted); --mdc-icon-size:20px; }
.wrap.fon.p-person header { row-gap:12px; } .wrap.fon .week::first-letter { text-transform:uppercase; }
/* næste aftale og vejret */
.wrap.fon .fmain .card.msg { display:flex; align-items:center; gap:8px; min-height:44px; padding:0 4px; margin:-8px 0 -12px; background:none; border:0; --mdc-icon-size:20px; } .wrap.fon .fmain .card.msg ha-icon { color:var(--muted); }
.fmain .card.msg .eyebrow { display:none; } .wrap.fon .fmain .msgtxt { font-size:16px; font-weight:400; line-height:1.25; }
.fhero { position:relative; min-height:132px; display:flex; }
.wrap.glas.fon .fnext { flex:1; min-width:0; padding:12px 4px 16px; background:none; border:0; border-radius:var(--ri); display:flex; flex-direction:column; justify-content:center; gap:4px; cursor:pointer; }
.fhero.art .fnext { padding-right:148px !important; }
.fnext span { color:var(--muted); font-size:16px; }
.fnext b { font-size:24px; line-height:1.2; overflow-wrap:anywhere; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
.fart { position:absolute; right:0; top:8px; width:140px; height:116px; padding:0; border:0; background:none; } .skyart { display:block; width:100%; height:100%; }
/* lister */
.wrap.glas.fon .flist { padding:12px 16px 4px; display:block; }
.wrap.fon .flist h2 { margin:0; font-size:16px; }
.wrap.fon .frow, .wrap.fon .fsrow, .wrap.fon .fswh { border-radius:0; }
.frow { width:100%; min-height:48px; display:flex; align-items:center; gap:12px; padding:0; border:0; border-top:1px solid var(--hair); background:none; color:var(--text); font-size:16px; text-align:left; cursor:pointer; --mdc-icon-size:24px; }
.flist > .frow:first-child, .fhd + .frow { border-top:0; }
.fhd { display:flex; align-items:center; justify-content:space-between; } .fhd button { display:flex; align-items:center; gap:4px; min-height:44px; margin:-12px -8px -12px 0; padding:0 0 0 16px; border:0; background:none; color:var(--val); font-size:14px; --mdc-icon-size:20px; }
.ft { flex:0 0 48px; color:var(--muted); font-variant-numeric:tabular-nums; }
.ft ha-icon { color:var(--muted); }
.fn { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.fn small { color:var(--muted); font-size:14px; margin-left:8px; }
.fw { display:flex; gap:4px; flex:none; }
.fmore { color:var(--muted); }
.fham { min-height:48px; display:inline-flex; align-items:center; gap:8px; padding:0 16px; border:1px solid var(--hair); border-radius:12px; background:var(--card); color:var(--text); font-size:16px; --mdc-icon-size:22px; }
.fdim, .fgo { color:var(--muted); }
.ftask { cursor:default; } .ftask.busy { opacity:.5; }
.ftask .chbox { width:44px; height:44px; flex:0 0 44px; margin:0 12px 0 -8px; border:0; background:none !important; position:relative; --mdc-icon-size:16px; }
.ftask .chbox::before { content:""; position:absolute; inset:8px; border-radius:50%; border:1.5px solid var(--muted); }
/* felter */
.ftiles { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; }
.wrap.glas.fon .ftile { display:flex; flex-direction:row; align-items:center; gap:12px; min-height:72px; padding:12px; text-align:left; color:var(--text); --mdc-icon-size:24px; font-size:16px; }
.ftile > ha-icon, .ftile > .wimg, .ftile > .wlogo { flex:none; } .wrap.fon .ftile > ha-icon { color:var(--muted); }
.ftile > .wimg, .ftile > .wlogo { width:24px !important; height:24px !important; }
.ftile > span:last-child { min-width:0; flex:1; }
.ftile b { display:block; font-size:16px; line-height:1.25; font-variant-numeric:tabular-nums; }
.ftile small { font-size:14px; line-height:1.25; color:var(--muted); display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
.wrap.fon .ftile.on > ha-icon { color:var(--accent); }
.wrap.glas.fon .ftile.go { background:var(--val); color:var(--on); border-color:transparent; }
.wrap.fon .ftile.go > ha-icon, .wrap.fon .ftile.go small { color:inherit; }
.wrap.fon .ftile.off { opacity:.7; }
/* musik og menu: én samlet bund */
.fnav, .fmp { position:fixed; left:0; right:0; z-index:6; border-top:1px solid var(--hair); background:var(--card); color:var(--text); }
.fnav { bottom:0; height:var(--fnavh); padding-bottom:var(--fsb); box-sizing:border-box; display:grid; grid-template-columns:repeat(var(--n), 1fr); }
.fnav button { border:0; background:none; color:var(--muted); font-size:12px; font-weight:400; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; padding:0; --mdc-icon-size:24px; min-width:0; }
.fnav button.on { color:var(--val); font-weight:500; }
.fnico { position:relative; display:block; height:24px; }
.fnico i { position:absolute; top:-6px; left:14px; min-width:18px; height:18px; box-sizing:border-box; padding:0 4px; border-radius:9px; background:var(--val); color:var(--on); font:500 12px/18px var(--bfont); text-align:center; font-variant-numeric:tabular-nums; }
.fnico i[hidden] { display:none; }
.fmp { bottom:var(--fnavh); height:64px; display:flex; align-items:center; gap:8px; padding:0 16px; box-sizing:border-box; }
.fmopen { flex:1; min-width:0; height:56px; display:flex; align-items:center; gap:12px; border:0; background:none; color:inherit; text-align:left; padding:0; font-size:16px; }
.fmopen > span:last-child { min-width:0; flex:1; }
.fmopen b, .fmopen small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; line-height:1.3; }
.fmopen small { font-size:14px; color:var(--muted); }
.fcv { width:44px; height:44px; flex:none; border-radius:var(--ri); object-fit:cover; background:var(--soft); display:grid !important; place-items:center; --mdc-icon-size:24px; }
.wrap.fon .fcv { color:var(--muted); } .fcv ha-icon { color:inherit; }
.fcv.big { width:80px; height:80px; border-radius:12px; }
.fmb { width:44px; height:44px; flex:none; border:0; border-radius:50%; background:none; color:inherit; display:grid; place-items:center; padding:0; --mdc-icon-size:24px; }
.fmp .fmplay { background:var(--text); color:var(--card); }
.fmb.busy, .fctl.busy { opacity:.55; }
.wrap.fon.ftyping .fnav { visibility:hidden; }
/* musikark */
.wrap.fon .overlay.fsheet { align-items:flex-end; background:rgba(12,13,15,.5); }
.fsh { width:100%; max-height:88vh; max-height:88dvh; overflow-y:auto; overscroll-behavior:contain; background:var(--card); color:var(--text); border-radius:20px 20px 0 0; padding:0 16px calc(16px + var(--fsb)); }
.fgrip { display:block; width:100%; height:44px; margin-bottom:-12px; border:0; background:none; padding:0; } .fgrip i { display:block; width:40px; height:4px; border-radius:2px; background:var(--muted); opacity:.5; margin:0 auto; }
.fsnow { display:flex; align-items:center; gap:16px; } .fsnow > div { min-width:0; } .fsnow b { display:block; font-size:20px; line-height:1.25; overflow-wrap:anywhere; } .fsnow span:not(.fcv) { color:var(--muted); font-size:16px; }
.fctls { display:flex; justify-content:center; align-items:center; gap:16px; margin:16px 0 4px; }
.fctl { width:56px; height:56px; border-radius:50%; border:0; background:none; color:var(--text); display:grid; place-items:center; --mdc-icon-size:28px; }
.fctl.pri { width:64px; height:64px; background:var(--text); color:var(--card); }
.wrap.fon .fsh h2 { margin:20px 0 8px; font-size:16px; }
.fchips { display:flex; flex-wrap:wrap; gap:8px; }
.fchip { min-height:44px; padding:0 16px; border-radius:var(--ri); border:1px solid var(--hair); background:none; color:var(--text); font-size:16px; }
.fchip.on { background:var(--val); border-color:var(--val); color:var(--on); } .fchip[disabled] { opacity:.45; }
.fvol { margin-top:16px; } .fvol b { font-size:16px; } .fvol .volrow input { height:44px; margin:0; background:linear-gradient(90deg, var(--val) var(--v), var(--hair) var(--v)) center / 100% 8px no-repeat; } .fvol .volnum { min-width:32px; text-align:right; color:var(--text); font-size:16px; }
.wrap.fon .fsh .radiocard { background:none; border:0; box-shadow:none; padding:0; } .wrap.fon .fsh .radiocard .sub { display:none; }
.wrap.fon .radios { display:flex; flex-wrap:wrap; gap:8px; } .wrap.fon .radio { min-height:44px; padding:0 12px; width:auto; border-radius:var(--ri); background:none; --mdc-icon-size:20px; } .wrap.fon .radio:not(.on) ha-icon { color:var(--muted); }
.wrap.fon .radio.on { background:var(--val); border-color:var(--val); color:var(--on); }
.fwide { width:100%; min-height:52px; margin-top:16px; border-radius:var(--ri); border:1px solid var(--hair); background:var(--card); color:var(--text); font-size:16px; font-weight:500; }
/* forsiden på en lav skærm (se _fonFit) */
.wrap.fon.ftight { gap:8px; } .wrap.fon.ftight main.fmain { gap:8px; } .wrap.fon.ftight { padding-bottom:calc(var(--fnavh) + 8px); } .wrap.fon.ftight.fmus { padding-bottom:calc(var(--fnavh) + 72px); }
.wrap.fon.ftight header.fhead { min-height:52px; } .ftight .fhero { min-height:100px; } .wrap.glas.fon.ftight .fnext { padding-top:4px; padding-bottom:8px; } .ftight .fart { top:0; width:116px; height:98px; } .ftight .fhero.art .fnext { padding-right:120px !important; } .ftight .fnext b { -webkit-line-clamp:2; }
.ftight2 .fnext > span:first-child { display:none; } .wrap.fon.ftight2 .fhero { min-height:84px; } .ftight2 .fart { top:-8px; } .wrap.glas.fon.ftight2 .ftile { min-height:56px; padding-top:4px; padding-bottom:4px; }
.wrap.glas.fon.ftight .flist { padding:8px 16px 0; } .ftight .frow { min-height:44px; } .wrap.glas.fon.ftight .ftile { min-height:60px; padding:8px 12px; }
@media (max-width: 380px) { .wrap.glas.fon .ftile { padding-left:10px; padding-right:8px; gap:8px; } }
/* mere */
.fpeople { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; }
.wrap.glas.fon .fpeople .card { display:flex; flex-direction:row; align-items:center; gap:12px; min-height:60px; padding:8px 12px; color:var(--text); font-size:16px; } .wrap.fon .fpeople .badge { width:32px; height:32px; font-size:14px; } .fpeople b { min-width:0; overflow:hidden; text-overflow:ellipsis; }
.wrap.glas.fon.p-more .flist { padding-top:4px; } .p-more .flist .frow { min-height:56px; }
/* indkøb: større skrift, fordi den læses på gående fod */
.fsadd { position:relative; display:flex; gap:8px; z-index:3; }
.fsadd input { flex:1; min-width:0; height:52px; box-sizing:border-box; border-radius:var(--ri); border:1px solid var(--hair); background:var(--card); color:var(--text); font:400 16px var(--bfont); padding:0 16px; }
.fsadd input:focus { outline:none; border-color:var(--val); }
.fsadd > button { width:52px; height:52px; flex:none; border:0; border-radius:var(--ri); background:var(--val); color:var(--on); display:grid; place-items:center; --mdc-icon-size:24px; }
#fssug { position:absolute; top:56px; left:0; right:60px; border-radius:var(--ri); background:var(--card); border:1px solid var(--hair); box-shadow:0 8px 24px rgba(0,0,0,.14); overflow:hidden; } #fssug[hidden] { display:none; }
#fssug button { display:block; width:100%; min-height:48px; padding:0 16px; border:0; border-top:1px solid var(--hair); background:none; color:var(--text); font-size:16px; text-align:left; } #fssug button:first-child { border-top:0; }
#fsbody { display:flex; flex-direction:column; gap:12px; }
.wrap.glas.fon .fslist { display:block; padding:0 16px; }
.fsrow { width:100%; min-height:60px; display:flex; align-items:center; gap:16px; padding:8px 0; border:0; border-top:1px solid var(--hair); background:none; color:var(--text); font-size:20px; line-height:1.2; text-align:left; }
.fslist > :first-child { border-top:0; }
.fsrow span { min-width:0; overflow-wrap:anywhere; }
.fsrow i { width:28px; height:28px; box-sizing:border-box; flex:none; border-radius:50%; border:1.5px solid var(--muted); color:transparent; display:grid; place-items:center; --mdc-icon-size:16px; }
.fsrow.x { color:var(--muted); } .fsrow.x span { text-decoration:line-through; } .fsrow.x i { background:var(--good); border-color:var(--good); color:var(--card); }
.wrap.fon .fsh2 { margin:8px 4px -4px; font-size:16px; }
#fsbody .fwide { margin-top:0; }
.wrap.glas.fon .fsdone { display:flex; flex-direction:row; align-items:center; gap:12px; padding:16px; font-size:16px; --mdc-icon-size:24px; } .fsdone ha-icon { color:var(--good); }
.fswh { width:100%; min-height:52px; display:flex; align-items:center; justify-content:space-between; border:0; background:none; color:var(--text); padding:0; font-size:16px; --mdc-icon-size:24px; }
.fswish { display:flex; align-items:center; gap:8px; min-height:60px; border-top:1px solid var(--hair); font-size:16px; } .fswish span { flex:1; min-width:0; overflow-wrap:anywhere; } .fswish small { display:block; font-size:14px; color:var(--muted); }
.fswish button { min-height:44px; padding:0 12px; border-radius:var(--ri); border:1px solid var(--hair); background:none; color:var(--text); font-size:16px; } .fswish button:first-of-type { background:var(--val); border-color:var(--val); color:var(--on); }
.fsoff { display:flex; align-items:center; gap:12px; padding:12px 16px; border-radius:var(--ri); background:var(--accentbg); font-size:14px; --mdc-icon-size:20px; }
/* ---------- undersiderne: ingen kasser i kasser, kun hårstreger ---------- */
.wrap.glas.fon :is(.mini, .soft, .hbtn, .ydone, .mtbtn, .mctl, .umore) { background:none; border:1px solid var(--hair); box-shadow:none; color:var(--text); }
.wrap.glas.fon .hbtn { min-height:44px; border-radius:var(--ri); font-size:16px; padding:8px 12px; }
.wrap.fon [class*="card car"] { scroll-margin-top:16px; }
.wrap.glas.fon .hbtn.go { background:var(--val); border-color:var(--val); color:var(--on); }
.wrap.glas.fon :is(.mini, .soft, .ydone, .mtbtn) { border-radius:var(--ri); min-height:44px; font-size:14px; }
.wrap.glas.fon .mini { padding:0 12px; }
.wrap.glas.fon .bdark { background:var(--val); color:var(--on); border:0; border-radius:var(--ri); min-height:44px; box-shadow:none; } .wrap.glas.fon .modal { border-radius:20px; box-shadow:0 16px 48px rgba(0,0,0,.24); padding:16px; }
/* kalender */
.wrap.fon .pills { flex:1 0 100%; margin:0; justify-content:flex-start; gap:8px; }
.wrap.glas.fon header .pill { min-height:44px; padding:0 12px; border-radius:var(--ri); border:1px solid var(--hair); box-shadow:none; font-size:14px; }
.wrap.glas.fon header .pill.on { background:var(--val); border-color:var(--val); color:var(--on); }
.wrap.glas.fon .cweek.now { border:1px solid var(--hair); }
.wrap.fon .cday { padding:8px 0; } .wrap.fon .cday.today { background:none; border-radius:0; padding:8px 0; } .wrap.fon .cday.today .cdl { color:var(--val); }
.wrap.fon :is(.cev, .uitem).special { background:none; padding-left:0; padding-right:0; margin-left:0; margin-right:0; } .wrap.fon .uitem.special { border-bottom-color:var(--hair); border-radius:0; }
/* hjemmet */
.wrap.fon .hgrid { gap:0; }
.wrap.glas.fon .htile { background:none; border:0; border-top:1px solid var(--hair); border-radius:0; box-shadow:none; padding:16px 0; } .wrap.fon .hgrid > .htile:first-child { border-top:0; padding-top:4px; } .wrap.fon .hgrid > .htile:last-child { padding-bottom:0; }
.wrap.glas.fon .hico, .wrap.glas.fon .chico { width:40px; height:40px; flex-basis:40px; border:0; border-radius:var(--ri); background:var(--soft); box-shadow:none; color:var(--muted); --mdc-icon-size:24px; }
.wrap.glas.fon .htile.on .hico { background:var(--accentbg); color:var(--accent); }
.wrap.fon .lcols { gap:8px; justify-content:space-between; } .wrap.fon .lcol { box-shadow:none; }
.wrap.fon input[type=range]::-webkit-slider-thumb { box-shadow:0 1px 3px rgba(0,0,0,.25); }
/* energi */
.wrap.fon .pbig, .wrap.fon .bigv { color:var(--text) !important; } .wrap.fon .pbig { font-size:48px; line-height:1; } .wrap.fon .bigv { font-size:28px; line-height:1.15; } .wrap.fon :is(.pbig, .bigv) small { font-size:16px; margin-left:4px; }
.wrap.fon .ptop { gap:12px; } .wrap.fon .pstats { width:100%; display:flex; flex-direction:column; gap:0; align-items:stretch; }
.wrap.glas.fon .pstat { background:none; border:0; border-radius:0; padding:0; } .wrap.fon .pstats .pstat { display:flex; flex-direction:row; justify-content:space-between; align-items:baseline; gap:12px; padding:8px 0; border-top:1px solid var(--hair); margin:0; } .wrap.fon .pstat b { font-size:16px; font-variant-numeric:tabular-nums; } .wrap.fon .pstat span { font-size:14px; } .wrap.fon .pstat.good b { color:var(--val); }
.wrap.fon .ustats { gap:8px 24px; }
.wrap.fon .bar i { border-radius:2px 2px 0 0; opacity:1; background:color-mix(in srgb, var(--text) 24%, var(--card)); } .wrap.fon .bar.past i { opacity:.5; } .wrap.fon .bar.now i { background:var(--text); outline:0; } .wrap.fon .bar.best i { background:var(--val); }
.wrap.glas.fon .chart.usechart .bar i, .wrap.glas.fon .chart.usechart.waterchart .bar i { background:color-mix(in srgb, var(--val) 60%, var(--card)); opacity:1; }
.wrap.fon .batbar { height:8px; border-radius:4px; } .wrap.fon .batbar i { background:var(--good); border-radius:4px; } .wrap.fon .batbar b { width:2px; height:16px; top:-4px; }
.wrap.fon .facts, .wrap.fon .wfacts { gap:0 16px; margin-top:12px; } .wrap.glas.fon :is(.fact, .wfact) { background:none; border:0; border-top:1px solid var(--hair); border-radius:0; padding:12px 0; gap:0 12px; align-items:center; } .wrap.fon :is(.fact, .wfact) ha-icon { --mdc-icon-size:24px; } .wrap.fon :is(.fact, .wfact) span { font-size:14px; } .wrap.fon :is(.fact, .wfact) b { font-size:16px; }
/* musik */
.wrap.glas.fon .mini.mparty { background:var(--val); border-color:var(--val); color:var(--on); } .wrap.glas.fon .mtbtn.pri { background:var(--val); border-color:var(--val); color:var(--on); }
.wrap.fon .nowcard .chead h2 { flex:1; } .wrap.fon .nowcard .chead .sub { flex:1 0 100%; order:3; white-space:normal; }
.wrap.glas.fon .spkmaster { background:none; border:0; border-bottom:1px solid var(--hair); border-radius:0; box-shadow:none; padding:4px 0 12px; margin:0; }
.wrap.glas.fon .spk { background:none; border:0; border-top:1px solid var(--hair); border-radius:0; padding:12px 0; box-shadow:none; } .wrap.fon .spkgrid { gap:0; } .wrap.fon .spkgrid > .spk:first-child { border-top:0; }
.wrap.glas.fon .mctl { width:44px; height:44px; flex-basis:44px; border:0; border-radius:50%; --mdc-icon-size:24px; } .wrap.glas.fon .mctl.mplay { width:56px; height:56px; flex-basis:56px; background:var(--text); color:var(--card); --mdc-icon-size:28px; }
.wrap.fon .plimg, .wrap.fon .cover { border-radius:var(--ri) !important; box-shadow:none; border:0; background:var(--soft); color:var(--muted); } .wrap.fon .plsrc { width:20px; height:20px; box-shadow:none; --mdc-icon-size:14px; }
.wrap.glas.fon .mctl.mshuf { width:auto; border:1px solid var(--hair); border-radius:var(--ri); padding:0 12px; font-size:14px; --mdc-icon-size:20px; } .wrap.glas.fon .mctl.mshuf.on { background:var(--val); border-color:var(--val); color:var(--on); }
.wrap.fon .chead:has(.mall) .sub { display:none; } .wrap.fon .pl.soundcloud .plimg.noimg { background:var(--soft); color:var(--muted); }
.wrap.fon .msearch { border-radius:var(--ri); background:var(--soft); border:0; box-shadow:none; } .wrap.fon .mkind { border-radius:var(--ri); background:var(--soft); border:0; box-shadow:none; } .wrap.fon .mkind button { border-radius:4px; } .wrap.glas.fon .mkind button.on { background:var(--card); color:var(--text); box-shadow:none; }
.wrap.glas.dark.fon .mkind button.on { background:#3a3b40; }
/* vejret */
.wrap.fon .wbtemp { font-size:48px; line-height:1; } .wrap.fon .wbicon { --mdc-icon-size:48px; color:var(--muted); } .wrap.fon .wicon { color:var(--muted); --mdc-icon-size:40px; } .wrap.fon .wbtxt { font-size:16px; }
.wrap.glas.fon .wday { background:none; border:0; box-shadow:none; } .wrap.fon .wrow b { font-size:16px; } .wrap.fon .wrow { padding:8px 0; } .wrap.fon .wrow ha-icon, .wrap.fon .whi ha-icon { color:var(--muted); --mdc-icon-size:24px; }
.wrap.fon .wrange { background:var(--soft); } .wrap.fon .wrange i { background:color-mix(in srgb, var(--val) 60%, var(--card)); } .wrap.fon .wpr { color:var(--val); font-size:14px; }
.wrap.fon .wtl { font:500 12px var(--bfont); } .wrap.fon .whl { font:400 12px var(--bfont); } .wrap.fon .wline { stroke:var(--accent); stroke-width:2; } .wrap.fon .wdot { display:none; } .wrap.fon .wpbar, .wrap.fon .wlegend .lp { fill:var(--val); background:var(--val); opacity:.5; }
.wrap.fon main.weathermain .wrow { display:grid; grid-template-columns:80px 24px 40px minmax(0,1fr) 36px 48px; gap:8px; } .wrap.fon .whours .chead .sub { white-space:normal; overflow:visible; }
/* årshjul */
.wrap.fon .ymon { font:500 34px var(--bfont); letter-spacing:0; } .yfn { font:400 40px var(--bfont); fill:var(--muted); pointer-events:none; } .wrap.fon .ymg.cur .yfn, .wrap.fon .ymg.sel .yfn { fill:var(--text); } .wrap.fon .ycm { font:500 56px var(--bfont); } .wrap.fon .ycw { font:400 36px var(--bfont); }
.wrap.fon .yseg.alt { fill:var(--card); } .wrap.fon .ymg.cur .yseg { fill:var(--soft); } .wrap.fon .ymg.sel .yseg { fill:color-mix(in srgb, var(--val) 16%, var(--card)); stroke:var(--val); }
.wrap.fon .yrow { font-weight:400; min-height:44px; } .wrap.fon .ylegend { font-size:14px; }
/* personer */
.wrap.glas.fon .tbox { border:0; background:none; border-radius:0; padding:0; margin-bottom:0; } .wrap.fon .tbhead { display:none; } .wrap.fon .tbox .myitem { background:none; border:0; border-radius:0; padding:8px 0; } .wrap.fon .tbox .myitem :first-child { color:var(--muted); }
.wrap.glas.fon .col .card.msg { background:none; border:0; border-bottom:1px solid var(--hair); border-radius:0; padding:8px 0 12px; } .wrap.fon .col .card.msg ha-icon { color:var(--muted); --mdc-icon-size:24px; }
.wrap.fon .uitem { padding-left:0; padding-right:0; } .wrap.fon .chday7 small { white-space:nowrap; } .wrap.fon .chrow { padding-left:0; padding-right:0; }
.wrap.fon .rail { gap:16px; } .wrap.glas.fon .pbtn .circle { width:44px; height:44px; border-radius:50%; font-size:16px; font-weight:500; box-shadow:none; } .wrap.fon .pbtn.on .circle { outline:2px solid var(--text); outline-offset:2px; }
.wrap.fon .chicon, .wrap.fon .chbox { box-shadow:none; }
@media (prefers-contrast: more) { .wrap.glas.fon { --hair:var(--muted); } }
`;

// v1.58: skærmtastaturets eget udseende (ligger i sin egen shadow-DOM nederst på siden).
const KB_STYLE = `
:host { all:initial; }
.kb { box-sizing:border-box; margin:0 auto; max-width:1180px; padding:6px 10px calc(6px + env(safe-area-inset-bottom)); background:rgba(22,26,30,.96); border-radius:18px 18px 0 0; box-shadow:0 -10px 40px rgba(0,0,0,.35); font-family:Inter,'Atkinson Hyperlegible Next',Barlow,system-ui,sans-serif; user-select:none; -webkit-user-select:none; touch-action:manipulation; }
.row { display:flex; gap:6px; margin:5px 0; }
.key { flex:1 1 0; min-width:0; height:clamp(44px, 5vh, 56px); border:0; border-radius:12px; background:#3a4048; color:#fff; font-family:inherit; font-weight:600; font-size:clamp(20px, 2.4vh, 26px); line-height:1; cursor:pointer; box-shadow:0 2px 0 rgba(0,0,0,.45); touch-action:manipulation; -webkit-tap-highlight-color:transparent; }
.key.down { background:#5c6670; transform:translateY(1px); box-shadow:none; }
.w-back, .w-shift, .w-sym, .w-abc, .w-hide { background:#2a2f35; font-size:clamp(15px, 2.1vh, 20px); }
.w-shift.on { background:#e7b94c; color:#1d1b18; }
.w-space { flex:5 1 0; }
.w-enter { flex:1.6 1 0; background:#2f6fd6; }
.w-enter.down { background:#4a86e8; }
.w-hide { flex:1.4 1 0; }
`;

if (!customElements.get("familie-tavle")) customElements.define("familie-tavle", Familietavle);
window.customCards = window.customCards || [];
window.customCards.push({ type: "familie-tavle", name: "Familietavle", description: "Familiens forside: i dag, næste 30 dage, vejr." });
console.info(`%c FAMILIETAVLE %c v${FT_VERSION} `, "background:#2f6fd6;color:#fff", "background:#eee;color:#333");

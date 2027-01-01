# Familietavlen – en familietavle i Home Assistant

Familietavlen er en vægskærm i Home Assistant, der samler familiens dag på ét sted: kalender, opgaver, vejr, skole, energi, musik og hjemmets apparater. Den er bygget som ét eget Lovelace-kort og er inspireret af Stig Færchs offentlige [infoskærm-guide](https://github.com/stigfaerch/infoskaerm-guide).

![Forsiden om dagen](billeder/01-forside.jpg)

> Beskrivelsen passer til v1.75 (december 2026). Alle navne og data i beskrivelsen og på billederne er fiktive. Billederne er taget fra en testside med testdata.

## Indhold
- [Overblik](#overblik)
- [Teknik](#teknik)
- [Forsiden](#forsiden)
- [Siderne](#siderne)
- [Design og temaer](#design-og-temaer)
- [Vægskærmen](#vægskærmen)
- [Automationer og scripts](#automationer-og-scripts)
- [Sikkerhed, drift og lærdomme](#sikkerhed-drift-og-lærdomme)
- [På vej](#på-vej)

## Overblik

Familien i eksemplet:

| Person | Rolle | Farve | Kalender |
| --- | --- | --- | --- |
| Mads | Far | Blå | Præfiks "Mads" i den fælles kalender |
| Line | Mor | Rød | Præfiks "Line" i den fælles kalender, vagter genkendes på titel |
| Oskar (8 år) | Barn, 2. klasse | Grøn | Egen Google-kalender + præfiks |
| Ella (5 år) | Barn, børnehave | Lilla | Egen Google-kalender + præfiks |

Principper:

- **Data live fra HA.** Intet kopieres ind i kortet. Navne, farver og datoer ligger i dashboardets config, aldrig i koden.
- **Hele kortet er en knap.** Et tryk på et kort åbner dets side, uden små pile-knapper.
- **Voksne bekræfter.** Handlinger, der koster noget eller ikke kan fortrydes, har en "Er du sikker?"-dialog, nogle også en voksen-PIN.
- **Private ting forbliver private.** Voksnes egne kalendere vises ikke, kun aftaler med præfiks i den fælles kalender.

## Teknik

Tavlen kører på Home Assistant OS på en lille mini-pc (Intel i5, 8 GB RAM) med Nabu Casa til fjernadgang. Selve tavlen er ét custom-kort (`custom:familie-tavle`) skrevet i ren JavaScript med shadow DOM og uden build-trin.

- **Distribution:** Kortet ligger i dette repo og installeres gennem Marketplace i Home Assistant (tidligere HACS). Al personlig config ligger kun i HA-dashboardet (se [dashboard.example.yaml](../dashboard.example.yaml)).
- **Dashboard:** Et separat dashboard i kiosk-tilstand med ét panel-view, der kun indeholder kortet. Undersider er sider inde i kortet, ikke HA-views.
- **Udvikling:** Hver version testes på en lokal testside med en simuleret `hass` og tages i skærmbilleder med Playwright, før den pushes.
- **AI som udvikler:** Claude har skrevet koden og lavet HA-ændringerne via en MCP-server. Hver ændring i HA og hver installation kræver et udtrykkeligt ja fra en voksen.

Integrationer, tavlen henter data fra:

| Område | Integration |
| --- | --- |
| Kalendere | Google Calendar (fuld integration, eget Google Cloud-projekt) |
| Opgaver og point | Donetick (selvhostet app) + integration fra Marketplace |
| Skole | Aula via et lille script på en ekstern server, der skubber skema og komme/gå til HA |
| Vejr | Met.no (time- og dagsprognose) |
| Elpris og forbrug | Energi Data Service + Eloverblik |
| Fjernvarme | Dansk Fjernvarme (eForsyning) |
| Vand | Novafos water / Watts On |
| Biler | Officiel Škoda-integration + VW Group EU Data Act |
| Elbillader | Zaptec (kun data), Monta (start og stop) |
| Musik | Music Assistant (Spotify + SoundCloud) på Denon HEOS-højttalere |
| Hvidevarer | Home Connect (opvasker), Electrolux (vaskemaskine) |
| Robotter | Roborock (støvsuger), Landroid (plæneklipper) |
| Lys | Shelly, LEDVANCE (lokal Tuya-variant) |
| Indkøb | HA's indbyggede to-do-liste |

## Forsiden

Forsiden svarer på "hvad sker der i dag, og hvem skal hvad?" uden et eneste tryk.

- **Toppen:** stort ur, dato, ugenummer og vejret nu. Til højre ligger chips med nedtællinger (jul, nytår, egne som vinterferie) og affaldschips, når en spand skal ud i morgen eller i overmorgen.
- **I dag:** besked til alle (alle kan rette den med et tryk), dagens citat i børnehøjde og en række pr. person, der har aftaler. Børnene har point og komme/gå-tider fra Aula ved navnet. Efter kl. 19 skifter boksen til **I morgen** med affald, der skal ud, og vejret næste morgen.
- **Arbejde:** vagter de næste 7 dage, genkendt på titlen, fx "Dagvagt" eller "Nattevagt".
- **Næste 14 dage** (antallet vælges med `days_ahead`): kommende aftaler grupperet pr. uge, med en farvet prik pr. person. Fødselsdage vises med alder.
- **Elpris:** prisen nu, dagens kurve og det billigste tidspunkt resten af dagen.
- **Vejr:** et tryk på vejret åbner vejrsiden.
- **Fælles opgaver:** dagens og de næste 7 dages opgaver fra Donetick. En rund ✓-boks lader en vælge, hvem der klarede opgaven, med "Er du sikker?" bagefter. Boksen fyldes så med personens farve. "Tag den" melder sig på en opgave.
- **Personknapper** i højre side åbner hver persons side. **Bundbjælken** åbner Hjemmet, Energi, Musik, Årshjul, Indkøb og Kalender.

Himlen bag kortene skifter efter solen: morgen, dag, solnedgang og nat. I december får forsiden et jule- og nytårstema.

![Forsiden ved solnedgang](billeder/02-forside-aften.jpg)

## Siderne

Alle sider åbnes inde i kortet og vender selv tilbage til forsiden efter 3 minutter uden tryk (`return_after_minutes`). Bundbjælken er på alle sider.

### Personsider
Hver person har en side i sin farve. Venstre kolonne har vejret, skoleskemaet for 3 skoledage (fra Aula, på mobil én dag ad gangen) og belønninger. I midten står personens egne kommende dage med en i dag-boks og "Godt at vide" med 3 nye fakta om dagen. Til højre ligger Mine opgaver, Mine pligter og Fælles opgaver med en prikrække for de sidste 7 dage.

![Personside](billeder/04-personside-oskar.jpg)

### Tjek ind (børnene)
Et dagligt tjek ind i op til 6 trin: humør, dagens pligter, quiz på "Godt at vide" og belønninger. Det giver point og en stribe af dage i træk. Børn, der ikke læser endnu, får pligterne som billeder. Belønninger koster point, og "Brug" kræver en voksen-PIN. Der er også et fælles mål for hele familien. Point ligger i HA-hjælpere (`counter` og `input_text`).

![Tjek ind, trin 1: humør](billeder/12-tjekind-ella.jpg)

### Kalender
En 6-ugers oversigt med filter pr. person. Den samler den fælles kalender, børnenes egne kalendere, helligdage, fødselsdage og affaldstømning. Personer genkendes på et præfiks i titlen ("Oskar: Fodbold").

![Kalender](billeder/03-kalender.jpg)

### Årshjul
Et hjul med årets 12 måneder og de tilbagevendende opgaver skrevet ind i hver måned. Ved siden af står Denne måned, Næste måned og Fast rytme. Opgaverne styres i Donetick og kan klares op til 14 dage før tid.

![Årshjul](billeder/05-aarshjul.jpg)

### Hjemmet
Apparater og lys: vaskemaskine og opvasker med "vask billigt", støvsugerrobot (start, find, rumvalg med antal gennemløb og med/uden gulvvask), plæneklipper og lys med lysstyrke-, Kelvin- og farvevalg.

![Hjemmet](billeder/06-hjemmet.jpg)

**Robotkort** (valgfri): plantegningen med robotstøvsugerens rute, hvor den er lige nu, batteri og areal. Tryk på et eller flere rum, vælg antal gange og gulvvask, og start. Ruten kommer fra Roborock-integrationens kort og opdateres ca. hvert halve minut under rengøring.

**Se huset i 3D** (valgfri): huset udefra og hver etage for sig, med vejr, dagslys, tændte lamper, bil, hvem der er hjemme og alle enheder på deres plads. Et tryk på en lampes ikon, i listen eller i huset, tænder og slukker den med det samme; tryk på navnet for lysstyrke. Et skjult lysbånd vises som skær ned ad væggen i lampens farve og styrke. De andre mærker åbner enheden. Én finger drejer, to fingre zoomer og flytter, også op i haven. Når en bil kører eller kommer hjem, ses turen: den kører ud over modellens kant og toner væk, og hjemad bakker den ind på sin plads. Åbnes siden inden for et kvarter efter, vises turen også. Sidder ladekablet i en bil, ses det fra laderen til bilens ladeklap, og den bil holder på pladsen ved laderen. Udendørs væglamper vises først tændt efter solnedgang, selv om kontakten er tændt om dagen. Robotplæneklipperen kører på plænen, når den klipper, og står ellers i laderen; den melder ikke sin position, så ruten er opdigtet. Når huset står stille, tegnes det i dobbelt opløsning, også mens noget kører. Er Home Assistant genstartet, mens radioen spillede, vises stationen med "sidst set", til højttaleren igen melder sin tilstand. Selve husmodellen er en privat fil i Home Assistant og ligger ikke i dette repo. Huset ligger klar i baggrunden, så siden åbner uden ventetid det meste af tiden.

### Energi
Timepris på strøm som søjlegraf fra grøn til rød, med tillæg og afgifter regnet med, og billigste periode fremhævet. Forbrug pr. time fra Eloverblik, fjernvarme, vand, biler og elbillader.

![Energi](billeder/07-energi.jpg)

### Musik
Spiller nu, højttalere med egen lydstyrke, en samlet skyder for en gruppe og "Spil med her". Playlister fra Spotify og SoundCloud (senest spillet, favoritter, søgning) og radio. Køen kan ses og ændres, og et tryk på "Spil nu" spørger først. Party-siden viser sangteksten og en QR-kode, så gæster kan vælge musik fra deres egen telefon.

![Musik](billeder/08-musik.jpg)

### Vejr
Temperatur og nedbør de næste 24 timer som graf, en 7-dagesprognose og detaljer.

![Vejr](billeder/09-vejr.jpg)

### Indkøb
Indkøbsliste med et katalog på 357 varer i 15 kategorier og søgning. "Vi mangler" går direkte på listen. "Jeg ønsker" bliver et ønske, som en voksen godkender med PIN.

![Indkøb](billeder/10-indkob.jpg)

## Design og temaer

- **Glas:** halvgennemsigtige kort over en himmel, der følger solen (`sun.sun`). Himmel og skær tegnes én gang som små billeder. Der er ingen sløring eller animation, så det også kører på en svag skærm-pc.
- **Fem skriftstørrelser** på brede skærme: 88, 40, 24, 18 og 15 px.
- **Skrift:** Atkinson Hyperlegible Next, fordi I og l ikke ligner hinanden. Tal står i Inter.
- **Personfarver** går igen i prikker, knapper, ✓-bokse og personsider.
- **Sæson:** juletema 1.–27. december og nytårstema 28. december–1. januar med nedtælling. Sneen er statisk og dæmpet.
- **Ældre udseender:** `style: "glow"` og `style: "flat"`.
- **Mobil:** op til 600 px har tavlen egen forside (næste aftale for den, der er logget ind, resten af dagen, elpris, opvask, bil, affald), fast menu og musiklinje nederst samt en indkøbsliste til afkrydsning i butikken. Afkrydsninger uden dækning gemmes på telefonen og sendes senere. Himlen øverst på forsiden følger vejret og døgnet, og alle sider på telefonen har samme rolige udseende med ensfarvede kort og én fremhævningsfarve.

<img src="billeder/11-mobil-forside.jpg" alt="Forside, musik og indkøb på mobil" width="900">

## Vægskærmen

Tavlen kan køre i fuld skærm på en lille Linux-pc med touchskærm. Opsætningen er beskrevet i [vejledningen til skærm-pc'en](../tools/compute-stick/README.md).

- **Pauseskærm:** sort med ur, dato, temperatur og den musik, der spiller. Den kan dæmpes om natten.
- **Skærm-menu:** hold på uret i 3 sekunder. Herfra kan kiosken lukkes, startes og genstartes.
- **Skærmtastatur** med æ, ø og å, bygget ind i kortet.

![Pauseskærm](billeder/13-pauseskaerm.jpg)

## Automationer og scripts

| Navn | Hvad den gør |
| --- | --- |
| Opvask når strømmen er billigst | Finder det billigste vindue inden for 12 timer ud fra timepriser og programmets varighed og sætter udskudt start. |
| Vask billigst / annullér | Det samme for vaskemaskinen. |
| Skema ikke opdateret | Push til en voksen, hvis skoleskemaet ikke er opdateret i 2 timer. |
| Besked når barnet går fra skole | Push, når Aula melder "gået" i samværsperioder. |
| Lys ved solnedgang | Lys tænder ved solnedgang og dæmpes langsomt ud om aftenen. |
| Lys når man kommer hjem | Lamper udenfor tænder, når en voksen kommer hjem efter mørkets frembrud. |
| Vask færdig / elbil færdig | Push, når vaskemaskinen eller opladningen er færdig. |

## Sikkerhed, drift og lærdomme

- **Hemmeligheder holdes ude af koden.** Repoet er offentligt, så navne, fødselsdage, Wi-Fi-kode og PIN står kun i HA.
- **Voksen-PIN er ikke sikkerhed.** Den holder børnene fra at bruge point eller godkende ønsker, men tavlen er logget ind som én bruger.
- **AI med fuld adgang skal bekræftes.** Hver ændring og installation kræver et udtrykkeligt ja.
- **Tavlen genindlæser selv** efter en ny version. Vent 5–6 minutter efter et push, før der installeres: GitHub cacher filer i 5 minutter.
- **Forældede data markeres** med en grå "opdateret kl. ..."-markering.
- **Integrationer ændrer sig.** En opdatering af Music Assistant gav højttalerne nye ID'er og fjernede grupperingen. Tavlen grupperer nu via HEOS.
- **Donetick tillader kun én ansvarlig** pr. opgave, så fælles voksenopgaver vises som to personer via config.

## På vej

- Kort over plæneklipperens spor over haven.

# Familietavle

**[Se hele beskrivelsen med skærmbilleder](docs/BESKRIVELSE.md)**

![Forsiden](docs/billeder/01-forside.jpg)

Custom Lovelace-kort (`custom:familie-tavle`) til Home Assistant: familiens forside med i dag pr. person, de næste 30 dage, vejr og besked til alle. Ingen eksterne afhængigheder.

- `dist/familietavle.js` – selve kortet
- `dist/familietavle-3d.js` – 3D-test med et opdigtet hus (hentes kun fra Skærm-menuen › Test 3D på skærmen). Kilde i `tools/3d`, bygges med `npm ci && npm run build`. Indeholder three.js (MIT).
- `dashboard.example.yaml` – eksempel på konfiguration

## Kalenderregler
- Første ord i titlen i familiekalenderen afgør personen (`prefixes` pr. person). `groups` giver flere personer ét præfiks. Resten er Fælles.
- Aftaler i en persons egen kalender (`calendar`) hører altid til personen.
- `presence`: aftaler med en bestemt titel vises som hjemme-status i stedet for som aftale.

## Personsider
- Tryk på et bogstav i højre side for at åbne personens side (egne aftaler + fælles, næste 30 dage).
- Siden går tilbage til forsiden efter `return_after_minutes` uden berøring (standard 3, 0 = aldrig).
- Åbn en bestemt side direkte med `#navn` i adressen, fx `/familie-tavle/forside#anna`.
- Sæt `user:` på en person til personens HA-brugernavn, så åbner tavlen automatisk deres side, når de logger ind.

## Indkøb
- En knap med `popup: shopping` åbner indkøbslisten (`shopping:`, standard `todo.indkobsliste`).
- "+ Opret" åbner kategorier (`shopping_categories`). Vælg varer eller skriv selv, og tryk "Vi mangler" eller "Jeg ønsker".
- Ønsker gemmes på samme liste med præfikset `wish_prefix` (standard "Ønske") og vises for sig med "Køb" og "Nej tak".
- Tallet på knappen viser, hvor mange varer der mangler.

## Kalenderregler
- Første ord i titlen i familiekalenderen afgør personen (`prefixes` pr. person). `groups` giver flere personer ét præfiks. Resten er Fælles.
- Aftaler i en persons egen kalender (`calendar`) hører altid til personen.
- `presence`: aftaler med en bestemt titel vises som hjemme-status i stedet for som aftale.

## Personsider
- Tryk på et bogstav i højre side for at åbne personens side (egne aftaler + fælles, næste 30 dage).
- Siden går tilbage til forsiden efter `return_after_minutes` uden berøring (standard 3, 0 = aldrig).
- Åbn en bestemt side direkte med `#navn` i adressen, fx `/familie-tavle/forside#anna`.
- Sæt `user:` på en person til personens HA-brugernavn, så åbner tavlen automatisk deres side, når de logger ind.

## Indkøb
- En knap med `popup: shopping` åbner indkøbslisten (`shopping:`, standard `todo.indkobsliste`) som popup med hurtigvalg (`shopping_quick`).
- Tallet på knappen viser, hvor mange varer der mangler.

## Kalender
- "Kalender ›" åbner en side med `calendar_weeks` uger (standard 6), uge for uge, med filter på Alle, Fælles eller én person.

## Hjemmet
En knap med `page: house` åbner siden "Hjemmet", sat op under `house:` (se `dashboard.example.yaml`). Felter pr. sektion: `title` og `tiles`. En flise er enten `type: washer`, `type: dishwasher` eller en entitet (`entity:`): switch/light/input_boolean tændes og slukkes med et tryk, vacuum og lawn_mower får Start/Pause/Hjem, script/scene/button får en Kør-knap, tidsstempler vises som "for 3 dage siden". Handlinger kan få en bekræftelse med `confirm:` (`plan_confirm`/`cancel_confirm` på maskinerne). Tryk på ikonet åbner HA's detaljevindue.

## Energi
En knap med `page: energy` åbner siden "Energi", sat op under `energy:`: `price` (Energi Data Service-sensor med `raw_today`/`raw_tomorrow`), `car` og evt. flere biler i `cars: []` (samme felter, plus `status` = integrationens statussensor og `charging` = binær ladesensor; valgfrit `plate` = nummerplade som brik ved navnet, entiteter fra Škoda-integrationen: battery, range, odometer, limit, lock, charging_state, charging_power, time_to_full, climate, tracker, doors, windows, trunk, hood) og `charger` (mode, power, session, total, online; valgfrit `monta: { switch, state, plug }` fra Monta-integrationen nickknissen/hass-monta = Start/Stop-kontakten, Tilstand-sensoren og Kabel tilsluttet-sensoren, som giver en Start/Stop ladning-knap med bekræftelse; valgfrit `label`, `confirm`, `note` og `private_script` + `private_label`/`private_confirm` = et script, der stopper en åben session og starter en privat – API-starter bogføres privat i Monta) samt `heat` (fjernvarme: energy_day, expected_energy_day, volume_day, supply, return, expected_return, delta_t, penalty, forecast_year, balance, synced) og `water` (vand: `last_day`, `this_year` og `data_until` = sensorer i m³ og et tidspunkt, `statistic` = id på langtidsstatistikken, som giver dagssøjlerne for de seneste 14 hele døgn, fx `novafos_watts:water_consumption`). Siden viser ellers kun data. Start/stop går altid gennem Monta, ikke laderens egen integration.

## Musik
En knap med `page: music` åbner siden "Musik", sat op under `music:`: `config_entry_id` (Music Assistant), `players` (liste med `entity`, valgfrit `name` og `radio_entity` = HEOS-afspilleren, hvis radiostationer skal vælges som kilde), `playlist_limit` (standard 8), `playlists` (faste URI'er først) og `radio` (stationsnavne; ellers bruges kildelisten fra `radio_entity`). Siden viser hvad der spiller, styrer afspilning og lydstyrke, samler og opdeler grupper og starter playlister via `music_assistant.play_media`.

## Tjek ind
`checkin:` med `tasks` (id, name, icon, points, evt. `people: [S]`), `week_goal`, `goal_text` og `people` pr. nøgle med `points` (en `counter`) og `done` (en `input_text`, max 255, gemmer dagens afkrydsninger som `ÅÅÅÅ-MM-DD|id,id`). Personsiden viser en Tjek ind-knap (én gang om dagen, `checkin_points` point, standard 1, med dage i træk; slå fra med `daily_checkin: false`) og opgaverne. `done` gemmer `dato|opgaver|stribe|sidste tjek ind|klokkeslæt`. Et tryk giver point, og et tryk mere fortryder. Ugens point (fra mandag, beregnet ud fra tællerens historik) vises på personsiden og som stjerne ved navnet på forsiden.

## Opgaver (Donetick)
`chores:` med `all` (fx `todo.all_tasks` fra Donetick-integrationen), `people` pr. nøgle med personens todo-liste (fx `J: todo.navn_s_tasks`), `days_ahead` (standard 7) og `title`. Forsiden viser kortet Fælles opgaver (fra `all`-listens attributter): dagens og forsinkede opgaver med ikon og antal dage over, hvem der har dem, "Tag den", udført-knap med valg af hvem der gjorde det (donetick.complete_task med completed_by), dagens klarede opgaver med navn og klokkeslæt, "X af Y har hjulpet de sidste 7 dage" (fra Donetick-aktivitetskalenderen) og de næste dage. `users` kobler Donetick-bruger-id til personnøgle. Personsiden viser "Mine opgaver". Et tryk markerer opgaven som udført via `todo.update_item`, og Donetick flytter gentagne opgaver til næste gang.

## Årshjul
Knap med `page: year`. `year:` med `tasks` (name, months [1-12], who [nøgler], suggestion), `seasons` (name, from, to, suggestion, color) som buer inderst og `rhythm` (name, text, who, suggestion, from/to) til listen "Fast rytme". Nålen viser dagens dato. Hver måned viser antal opgaver; tryk på en måned for at se dens opgaver. Opgaver fra Donetick-integrationen (opgave-sensorer med `frequency_type`) kommer automatisk med: interval på flere måneder eller år placeres i hjulet, resten under Fast rytme. Hvem en opgave er tildelt, kobles via `chores.users` (Donetick-bruger-id -> personnøgle) eller samme navn. Slå fra med `year.donetick: false`. `year.overrides` retter en Donetick-opgave efter navn, fx `{ "Klippe græskanter": { text: "Den 1. · apr–okt", from: 4, to: 10 } }` (gråtones uden for sæson) eller `months: [...]` for at placere den i hjulet.

## Vejret
Tryk på vejr-kortet for at åbne en underside med "føles som" (beregnet vindafkøling), vind og vindstød, luftfugtighed, UV, solop- og nedgang, de næste 24 timer (temperatur og nedbør) og 7 dage. Data fra `weather:`-entiteten (fx met.no).

## Dagens citat
`quote: true` viser et opløftende citat i børnehøjde. Det står i toppen af forsiden, når der ikke er en mærkedag, og på personsiderne. Citatet skifter én gang i døgnet. Egne citater: `quote: {extra: ["…"]}`, og `replace: true` bruger kun dine egne.

## Fødselsdage
`birthdays: [{name, key, date: "ÅÅÅÅ-MM-DD"}]` giver et banner med flag og alder på dagen, og "X fylder N" i listen over kommende dage. Fødselsdagskalenderen virker stadig ved siden af.

## Arbejde
`work: {people: {<key>: {match: ["vagt"]}}, days: 7}` finder aftaler for personen, hvis titel indeholder et af ordene (fx "KT Dagvagt 6:45-19"), og viser en uge med dag-, aften- og nattevagter. Vagterne skjules i "Næste 30 dage" (`hide_in_lists: false` viser dem).

Vagter uden præfiks i titlen (fx "Dagvagt 6:45-19") regnes som den persons, hvis `match` passer, når kun én person passer. Slå det fra med `claim: false`.

## Tjek ind i 6 trin og belønninger
Tryk "Tjek ind" på en personside, så åbner en guide: 1) humør (kan springes over eller skjules), 2) dagens besked ("Set"), 3) dagens aftaler og opgaver ("Set" / "Kan ikke i dag"), 4) dagens citat + quiz på gårsdagens (`quiz_points`, standard 1), 5) pligter, 6) færdig med point, stribe og sparegris. `checkin.wizard: false` giver den gamle ét-tryks tjek ind. Forsiden viser, hvem der har tjekket ind, humør (hvis ikke skjult) og antal "kan ikke i dag".

`checkin.rewards: [{name, points, icon}]` er belønninger, man sparer op til. "Brug" kræver, at en voksen trykker Ja, og trækker point fra. Ugemålet tæller stadig de optjente point. `checkin.shared_reward: {name, icon}` vises som nået, når alle har nået `week_goal`.

## Skoleskema fra Aula
Kræver en server med [Aula-huskeliste](https://github.com/jesperbagger/aula-huskeliste) (aula-mcp). Kør på serveren:

```
curl -fsSL https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/aula-skema/install.sh | sudo bash
```

Scriptet spørger om HA-adressen og et langtidsholdbart adgangstoken (gemmes kun på serveren) og sender løbende denne og næste uges timer til HA som `sensor.skoleskema_<navn>`. I kortet: `school: {people: {<key>: sensor.skoleskema_<navn>}, hide: ["PÆ2"]}`. Personsiden viser de næste tre skoledage, og forsiden viser "Skole 8.00–13.30".

### Komme/gå
Samme script sender også dagens komme/gå-status som `sensor.kommegaa_<navn>` (Kommet, Gået, Syg, Fri …, med tjek ind-/ud-tid og planlagt hentetid). Hvilke børn styres af `KOMMEGAA_BOERN` i `/etc/aula-skema/skema.env` (samme format som `SKEMA_BOERN`). Opdateres hvert 10. minut mellem 6 og 18, ellers hver time. I kortet: `kommegaa: {<key>: sensor.kommegaa_<navn>}`. Vises kun på barnets egen side, øverst i "Mine aftaler i dag".

## Godt at vide, humør og billed-tjek ind
`facts: true` viser kortet "Godt at vide" på personsiderne: tre korte fakta i børnehøjde om dagen (tryk for den næste). I i dag-boksen viser "Sådan har jeg det" barnets humør fra tjek ind. `checkin.people.<key>.pictures: true` giver et tjek ind med store billeder og næsten ingen tekst til børn, der ikke kan læse endnu. En pligt kan begrænses til bestemte børn med `people: [<key>]`.

## Årshjul: Klaret
Opgaver fra Donetick har en "Klaret"-knap i månedslisterne, når de forfalder i den måned (eller før). Ellers står næste dato. Knappen spørger, hvem der lavede den, og kalder `donetick.complete_task`.

## Affald
`waste:` med `days_before` og `types` (name, icon, color, dates som "ÅÅÅÅ-MM-DD"). Tømninger vises i kalendersiden og øverst på forsiden fra `days_before` dage før. `image:` (fx en data-URL) bruges i stedet for ikonet, hvis den er sat.

## Installation (HACS)
HACS → ⋮ → Brugerdefinerede repositories → tilføj repoets URL som type *Dashboard* → installér *Familietavle*.

## Bemærk
Alt i `/config/www` kan hentes uden login via `/local/`. Derfor står navne og kalendere i dashboardets YAML, ikke i JS-filen.

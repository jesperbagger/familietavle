# Familietavle

Custom Lovelace-kort (`custom:familie-tavle`) til Home Assistant: en familietavle til en vægskærm med dagens aftaler pr. person, kommende dage, vejr, opgaver, indkøb, energi, musik og husets apparater. Hele tavlen er ét kort i én JavaScript-fil uden byggetrin.

**[Se beskrivelsen med skærmbilleder](docs/BESKRIVELSE.md)**

![Forsiden](docs/billeder/01-forside.jpg)

Navne og data på billederne er opfundne.

## Indhold i repoet

| Sti | Indhold |
| --- | --- |
| `dist/familietavle.js` | Selve kortet |
| `dist/familietavle-3d.js` | 3D-viseren til siden "Huset" samt 3D-testen med et opdigtet hus. Hentes først, når huset skal bruges eller lægges klar. Indeholder ingen husmodel. Kilde i `tools/3d`, bygges med `npm ci && npm run build`. Indeholder three.js (MIT) |
| `dashboard.example.yaml` | Eksempel på konfiguration |
| `tools/compute-stick` | [Kiosk på en lille Linux-pc](tools/compute-stick/README.md): fuld skærm, styring fra HA, natdæmpning |
| `tools/aula-skema` | Skoleskema og komme/gå fra Aula til HA |

## Installation

Kortet hentes gennem Marketplace i Home Assistant (tidligere HACS):

1. Åbn *Indstillinger › Marketplace* som administrator.
2. Vælg *Add from link*, indsæt `https://github.com/jesperbagger/familietavle`, og installér *Familietavle*.
3. Genindlæs browseren.
4. Opret et dashboard med én visning af typen *Panel*, og brug [dashboard.example.yaml](dashboard.example.yaml) som start.

Med HACS i en ældre Home Assistant: HACS → ⋮ → Brugerdefinerede repositories → repoets URL → type *Dashboard*.

Der må kun være én ressource til kortet (`/local/community/familietavle/…`). Ligger der også en ældre kopi, kan den blokere den nye version.

Efter en ny version i `main` kan der gå op til 5 minutter, før GitHub udleverer den nye fil. Vent derfor lidt med at installere. Tavlen genindlæser selv, når `update.familietavle` skifter version (`update_entity` vælger en anden entitet, `auto_reload: false` slår det fra).

## Hold personlige data ude af repoet

Navne, kalendere og entiteter hører til i dashboardets YAML, ikke i JS-filen. Alt i `/config/www` kan hentes uden login via `/local/`, og repoet er offentligt.

## Generelle indstillinger

| Nøgle | Standard | Virkning |
| --- | --- | --- |
| `mode` | `auto` | Lyst om dagen og mørkt om aftenen. `light` og `dark` låser det |
| `style` | glas | `glow` og `flat` giver ældre udseender |
| `font` | | `classic` giver den tidligere skrift |
| `soft` | til | `false` slår bløde sideskift fra |
| `season` | til | `false` slår jule- og nytårstema fra |
| `days_ahead` | 30 | Antal dage i listen over kommende aftaler |
| `calendar_weeks` | 6 | Antal uger på kalendersiden |
| `refresh_minutes` | 5 | Hvor tit kalendere hentes |
| `return_after_minutes` | 3 | Tilbage til forsiden uden berøring. 0 = aldrig |
| `phone` | til | Eget layout på skærme op til 600 px. Toppen viser vejret nu som en tegning (sol, skyer, regn, sne, måne) ud fra `weather`. `false` giver det gamle. Personen findes ud fra den person i Home Assistant, som brugeren er koblet til (fornavn = `people[].name`), ellers `people[].user`. `owner: M` på en bil vælger, hvis bil der vises |
| `evening_from` | 19 | Tidspunkt, hvor "I dag" bliver til "I morgen". `false` slår det fra |
| `countdowns` | | Egne nedtællinger: `[{name, date: "ÅÅÅÅ-MM-DD", from_days: 30, emoji}]` |
| `info` | | Aftaler uden person, der får et ikon: `[{match: "Vinduespudser", icon: "mdi:…"}]` |
| `filtered_calendars` | | Private kalendere, hvor kun aftaler med bestemte præfikser vises: `[{entity, prefixes: [Mads]}]` |
| `adult_pin` | | Kode til skærm-menu, belønninger og ønsker. Holder børn ude, men er ikke sikkerhed |

### Vægskærm

`screensaver`, `kiosk`, `keyboard` og `admin_hold_seconds` er beskrevet i [vejledningen til skærm-pc'en](tools/compute-stick/README.md). Hold på uret i 3 sekunder for at åbne skærm-menuen.

## Kalenderregler
- Første ord i titlen i familiekalenderen afgør personen (`prefixes` pr. person). `groups` giver flere personer ét præfiks. Resten er Fælles.
- Aftaler i en persons egen kalender (`calendar`) hører altid til personen.
- `presence`: aftaler med en bestemt titel vises som hjemme-status i stedet for som aftale.

## Personsider
- Tryk på et bogstav i højre side for at åbne personens side (egne aftaler + fælles, de næste `days_ahead` dage).
- Siden går tilbage til forsiden efter `return_after_minutes` uden berøring (standard 3, 0 = aldrig).
- Åbn en bestemt side direkte med `#navn` i adressen, fx `/familie-tavle/forside#anna`.
- Sæt `user:` på en person til personens HA-brugernavn, så åbner tavlen automatisk deres side, når de logger ind.

## Indkøb
- En knap med `popup: shopping` åbner indkøbslisten (`shopping:`, standard `todo.indkobsliste`).
- "+ Opret" åbner kategorier (`shopping_categories`). Vælg varer eller skriv selv, og tryk "Vi mangler" eller "Jeg ønsker".
- Ønsker gemmes på samme liste med præfikset `wish_prefix` (standard "Ønske") og vises for sig med "Køb" og "Nej tak".
- Tallet på knappen viser, hvor mange varer der mangler.

## Kalender
- "Kalender ›" åbner en side med `calendar_weeks` uger (standard 6), uge for uge, med filter på Alle, Fælles eller én person.

## Hjemmet
En knap med `page: house` åbner siden "Hjemmet", sat op under `house:` (se `dashboard.example.yaml`). Felter pr. sektion: `title` og `tiles`. En flise er enten `type: washer`, `type: dishwasher` eller en entitet (`entity:`): switch/light/input_boolean tændes og slukkes med et tryk, vacuum og lawn_mower får Start/Pause/Hjem, script/scene/button får en Kør-knap, tidsstempler vises som "for 3 dage siden". Handlinger kan få en bekræftelse med `confirm:` (`plan_confirm`/`cancel_confirm` på maskinerne). Tryk på ikonet åbner HA's detaljevindue.

## Energi
**Huset i 3D (valgfrit).** Med `model3d:` i konfigurationen får siden Hjemmet knappen "Se huset i 3D". `file` = husmodellen i Home Assistants medier (fx `media-source://media_source/local/husmodel.png`), `people` = personens bogstav og `person.`-entitet, `robot_room` = sensor med robotstøvsugerens aktuelle rum, `quality` = `hoej`, `mellem` eller `lav` (ellers vælges selv; `lav` slår kantudjævningen fra). Vejr kommer fra `weather`, lys efter solen fra `sun.sun`, og bilerne fra `energy` (`car` og `cars`, samme rækkefølge som i modellen). En bil vises, når dens `tracker` er hjemme; har den ingen, kan den følge en telefon med `car_trackers`, fx `[null, person.bo]`. Kommer eller kører bilen, vises turen ind eller ud over modellens kant. Kender modellen laderen, vises ladekablet på den bil, der er sat til. Plæneklipperen (`lawn_mower.`) vises på plænen, hvis modellen indeholder en; ruten er opdigtet, for klipperen melder ikke sin position. Husmodellen er privat: den ligger ikke i dette repo, hentes med login og er pakket som en ekstra blok i en almindelig PNG-fil, fordi Home Assistants medier kun tager billeder, lyd og video. Et program, der komprimerer billedet, fjerner modellen. Huset lægges klar på forhånd (vægskærm: kort efter start; telefon: når Hjemmet eller "Mere" åbnes), og modellen gemmes i browserens lager på enheden. Lægges en ny fil i Medier, hentes den af sig selv, næste gang tavlen indlæses.

**Robotkort (valgfrit).** Med `robot_map:` får robotstøvsugeren på siden Hjemmet knappen "Kort" i stedet for "Rum": en tegnet plantegning med robottens rute, dens plads og valg af rum ved at trykke på dem. Kræver Home Assistants egen Roborock-integration og en ældre model, hvis kort tegnes med de faste farver (v1-protokollen, fx S7). `vacuum` = robotten, `image` = kortets `image.`-entitet, `room` = sensoren med aktuelt rum, `battery`, `area`, `time` og `last` = sensorer til status, `map_select` + `map` = vælgeren og navnet på det kort, plantegningen passer til (står robotten med et andet kort, vises hverken rute eller rumvalg), og `wear` = sliddele, der nævnes, når resten er 0. Selve tegningen står i `plan` i meter: `size`, `floor`, `walls` og `windows` som `[x0, y0, x1, y1]`, `doors` som `[x, y, radius, vinkel lukket, vinkel åben]`, `items` (`["r", slags, x, y, bredde, højde, runding]`, `["c", slags, x, y, radius]`, `["l", slags, x0, y0, x1, y1]`), `dock` som `[x, y, vinkel]` og `rooms` med `id` og `name`, som robotten bruger dem (se handlingen `roborock.get_maps`), omrids `poly` og navnets plads `at`. Tavlen finder selv, hvordan robottens kort skal drejes og flyttes, ved at lægge rummene oven på hinanden. Passer under 60 % af gulvet, vises kun det aktuelle rum. `picture` er valgfri: et billede af etagen set lige oppefra (fx fra en 3D-model), lagt i Medier (`media-source://media_source/local/plantegning.webp`). Det skal dække præcis `size` med nord som i `plan` og bestå af to lige høje halvdele: øverst hele etagen, nederst kun møblerne på gennemsigtig baggrund, så ruten kan tegnes ind under dem. Uden billedet, eller hvis det ikke kan hentes, bruges tegningen fra `plan`. Vægge, vinduer og døre tegnes altid fra `plan`. Plantegning og billede er private og hører til i dashboardets konfiguration, ikke i dette repo.

En knap med `page: energy` åbner siden "Energi", sat op under `energy:`: `price` (Energi Data Service-sensor med `raw_today`/`raw_tomorrow`), `car` og evt. flere biler i `cars: []` (samme felter, plus `status` = integrationens statussensor og `charging` = binær ladesensor; valgfrit `plate` = nummerplade som brik ved navnet, entiteter fra Škoda-integrationen: battery, range, odometer, limit, lock, charging_state, charging_power, time_to_full, climate, tracker, doors, windows, trunk, hood); er `climate` sat, får bilens kort knappen "Start varme"/"Stop varme" og `charger` (mode, power, session, total, online; valgfrit `monta: { switch, state, plug }` fra Monta-integrationen nickknissen/hass-monta = Start/Stop-kontakten, Tilstand-sensoren og Kabel tilsluttet-sensoren, som giver en Start/Stop ladning-knap med bekræftelse; valgfrit `label`, `confirm`, `note` og `private_script` + `private_label`/`private_confirm` = et script, der stopper en åben session og starter en privat – API-starter bogføres privat i Monta) samt `heat` (fjernvarme: energy_day, expected_energy_day, volume_day, supply, return, expected_return, delta_t, penalty, forecast_year, balance, synced) og `water` (vand: `last_day`, `this_year` og `data_until` = sensorer i m³ og et tidspunkt, `statistic` = id på langtidsstatistikken, som giver dagssøjlerne for de seneste 14 hele døgn, fx `novafos_watts:water_consumption`). Siden viser ellers kun data. Start/stop går altid gennem Monta, ikke laderens egen integration.

## Musik
En knap med `page: music` åbner siden "Musik", sat op under `music:`: `config_entry_id` (Music Assistant), `players` (liste med `entity`, valgfrit `name` og `radio_entity` = HEOS-afspilleren, hvis radiostationer skal vælges som kilde), `playlist_limit` (standard 8), `playlists` (faste URI'er først) og `radio` (stationsnavne; ellers bruges kildelisten fra `radio_entity`). Siden viser hvad der spiller, styrer afspilning og lydstyrke, samler og opdeler grupper og starter playlister via `music_assistant.play_media`.

### Musikkø, favoritter og Party

Home Assistant kan ikke selv vise hele køen fra Music Assistant. Kortet bruger derfor `rest_command` til Music Assistants API, hvis de findes:

| Kommando | Felter fra kortet | Bruges til |
| --- | --- | --- |
| `ma_koe` | `queue_id`, `offset`, `limit` | Vise køen (`player_queues/items`) |
| `ma_koe_flyt` | `queue_id`, `queue_item_id`, `pos_shift` | Flytte et nummer (`player_queues/move_item`) |
| `ma_koe_slet` | `queue_id`, `queue_item_id` | Fjerne et nummer (`player_queues/delete_item`) |
| `ma_koe_spil` | `queue_id`, `index` | Spille et nummer nu (`player_queues/play_index`) |
| `ma_favoritter` | | Læse favoritter |
| `ma_favorit_til` / `ma_favorit_fra` | `uri` / `item_id` | Sætte og fjerne hjerte |
| `ma_party_url` / `ma_party_til_fra` | / `til` | Gæsteadgang med QR-kode |

```yaml
rest_command:
  ma_koe:
    url: http://<ha-ip>:8095/api
    method: POST
    headers:
      authorization: !secret ma_token      # "Bearer <nøgle>"
    content_type: "application/json; charset=utf-8"
    payload: >
      {"message_id": "1", "command": "player_queues/items",
       "args": {"queue_id": "{{ queue_id }}", "limit": {{ limit }}, "offset": {{ offset }}}}
```

Nøglen laves i Music Assistant under *Settings › Profile › Security*. Se [API-vejledningen](https://www.music-assistant.io/api/) og `http://<ha-ip>:8095/api-docs` på din egen server. Uden kommandoerne virker siden stadig, men viser kun det næste nummer.

`wifi: {ssid, password}` viser en QR-kode til gæstenetværket på Party-siden. Skriv ikke koden direkte i YAML: peg på hjælpere (`input_text.…`). `party_corner: false` skjuler QR-hjørnet på Musik.

Sangtekster hentes af browseren fra lrclib.net (titel og kunstner sendes), og programnavne fra DR's uofficielle radio-API.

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
`work: {people: {<key>: {match: ["vagt"]}}, days: 7}` finder aftaler for personen, hvis titel indeholder et af ordene (fx "Line Dagvagt 7-15"), og viser en uge med dag-, aften- og nattevagter. Vagterne skjules i listen over kommende dage (`hide_in_lists: false` viser dem).

Vagter uden præfiks i titlen (fx "Dagvagt 7-15") regnes som den persons, hvis `match` passer, når kun én person passer. Slå det fra med `claim: false`.

## Tjek ind i 6 trin og belønninger
Tryk "Tjek ind" på en personside, så åbner en guide: 1) humør (kan springes over eller skjules), 2) dagens besked ("Set"), 3) dagens aftaler og opgaver ("Set" / "Kan ikke i dag"), 4) dagens citat + quiz på gårsdagens (`quiz_points`, standard 1), 5) pligter, 6) færdig med point, stribe og sparegris. `checkin.wizard: false` giver den gamle ét-tryks tjek ind. Forsiden viser, hvem der har tjekket ind, humør (hvis ikke skjult) og antal "kan ikke i dag".

`checkin.rewards: [{name, points, icon}]` er belønninger, man sparer op til. "Brug" kræver, at en voksen trykker Ja, og trækker point fra. Ugemålet tæller stadig de optjente point. `checkin.shared_reward: {name, icon}` vises som nået, når alle har nået `week_goal`.

## Skoleskema fra Aula
Kræver en server med [Aula-huskeliste](https://github.com/jesperbagger/aula-huskeliste) (aula-mcp). Kør på serveren:

```
curl -fsSL https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/aula-skema/install.sh | sudo bash
```

Scriptet spørger om HA-adressen og et langtidsholdbart adgangstoken (gemmes kun på serveren) og sender løbende denne og næste uges timer til HA som `sensor.skoleskema_<navn>`. I kortet: `school: {people: {<key>: sensor.skoleskema_<navn>}, hide: ["Pause"]}`. Personsiden viser de næste tre skoledage, og forsiden viser "Skole 8.00–13.30".

Aula sender skemaet uændret i ferierne. Skriv derfor fridagene i `school.free`, så skjules skoletiderne: `free: ["2026-12-23/2027-01-03", "2027-06-05"]` (første og sidste fridag er med).

### Komme/gå
Samme script sender også dagens komme/gå-status som `sensor.kommegaa_<navn>` (Kommet, Gået, Syg, Fri …, med tjek ind-/ud-tid og planlagt hentetid). Hvilke børn styres af `KOMMEGAA_BOERN` i `/etc/aula-skema/skema.env` (samme format som `SKEMA_BOERN`). Opdateres hvert 10. minut mellem 6 og 18, ellers hver time. I kortet: `kommegaa: {<key>: sensor.kommegaa_<navn>}`. Vises kun på barnets egen side, øverst i "Mine aftaler i dag".

## Godt at vide, humør og billed-tjek ind
`facts: true` viser kortet "Godt at vide" på personsiderne: tre korte fakta i børnehøjde om dagen (tryk for den næste). I i dag-boksen viser "Sådan har jeg det" barnets humør fra tjek ind. `checkin.people.<key>.pictures: true` giver et tjek ind med store billeder og næsten ingen tekst til børn, der ikke kan læse endnu. En pligt kan begrænses til bestemte børn med `people: [<key>]`.

## Årshjul: Klaret
Opgaver fra Donetick har en "Klaret"-knap i månedslisterne, når de forfalder i den måned (eller før). Ellers står næste dato. Knappen spørger, hvem der lavede den, og kalder `donetick.complete_task`.

## Affald
`waste:` med `days_before` og `types` (name, icon, color, dates som "ÅÅÅÅ-MM-DD"). Tømninger vises i kalendersiden og øverst på forsiden fra `days_before` dage før. `image:` (fx en data-URL) bruges i stedet for ikonet, hvis den er sat.

## Licens

[MIT](LICENSE). `dist/familietavle-3d.js` indeholder three.js, som også er MIT-licenseret.

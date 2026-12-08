# Familietavle

Custom Lovelace-kort (`custom:familie-tavle`) til Home Assistant: familiens forside med i dag pr. person, de næste 30 dage, vejr og besked til alle. Ingen eksterne afhængigheder.

- `dist/familietavle.js` – selve kortet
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

## Installation (HACS)
HACS → ⋮ → Brugerdefinerede repositories → tilføj repoets URL som type *Dashboard* → installér *Familietavle*.

## Bemærk
Alt i `/config/www` kan hentes uden login via `/local/`. Derfor står navne og kalendere i dashboardets YAML, ikke i JS-filen.

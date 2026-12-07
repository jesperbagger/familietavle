# Familietavle

Custom Lovelace-kort (`custom:familie-tavle`) til Home Assistant: familiens forside med i dag pr. person, de næste 30 dage, vejr og besked til alle. Ingen eksterne afhængigheder.

- `dist/familietavle.js` – selve kortet
- `dashboard.example.yaml` – eksempel på konfiguration

## Kalenderregler
- Første ord i titlen i familiekalenderen afgør personen (`prefixes` pr. person). `groups` giver flere personer ét præfiks. Resten er Fælles.
- Aftaler i en persons egen kalender (`calendar`) hører altid til personen.
- `presence`: aftaler med en bestemt titel vises som hjemme-status i stedet for som aftale.

## Installation (HACS)
HACS → ⋮ → Brugerdefinerede repositories → tilføj repoets URL som type *Dashboard* → installér *Familietavle*.

## Bemærk
Alt i `/config/www` kan hentes uden login via `/local/`. Derfor står navne og kalendere i dashboardets YAML, ikke i JS-filen.

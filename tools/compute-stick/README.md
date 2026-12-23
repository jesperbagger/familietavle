# Familietavlen på en lille Linux-pc som vægskærm

Til fx en Intel Compute Stick eller mini-pc med Debian 13 og Xfce, tilsluttet en (touch)skærm.

## 1. Kiosk på skærm-pc'en
Forudsætter automatisk login (LightDM) og at tavlen virker i Chromium, når man er logget ind i HA én gang.

```sh
wget -q https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/compute-stick/install.sh
sudo sh install.sh http://<home-assistant-ip>:<port>/familie-tavle
```

Det giver
- `tavle-kiosk`: tavlen i fuld skærm ved login; browseren startes igen, hvis den lukker uventet; ingen pauseskærm eller skærmslukning.
- `tavle-ctl luk | start | genstart | sluk`: styring lokalt eller fra Home Assistant.
- "Start tavlen" i programmenuen (kan trykkes på en touchskærm, når kiosken er lukket).

## 2. Lad Home Assistant styre skærmen (valgfrit)
I terminalen i Studio Code Server (eller en anden terminal med adgang til `/config`):

```sh
mkdir -p /config/.ssh
ssh-keygen -t ed25519 -N "" -C ha-tavle -f /config/.ssh/tavle_ed25519
cat /config/.ssh/tavle_ed25519.pub | ssh -o UserKnownHostsFile=/config/.ssh/known_hosts <bruger>@<skærm-ip> tavle-tilfoej-ha-noegle
```
Den sidste kommando beder om skærm-pc'ens adgangskode én gang. Nøglen kan bagefter kun køre `tavle-ctl` (ingen skal).

Tilføj `shell_command` fra [ha-shell-commands.yaml](ha-shell-commands.yaml) i `configuration.yaml` og genstart Home Assistant.

## 2b. Dæmp skærmen, når den ikke bruges (valgfrit)
Mange touchskærme sender intet, mens de er i dvale, så et tryk kan ikke vække dem. `tavle-lys` lader derfor skærmen være tændt, men gør billedet sort og skruer ned for baggrundslyset efter 10 minutter. Det første tryk vækker kun skærmen og når ikke frem til tavlen.

```sh
wget -q https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/compute-stick/tavle-lys
wget -q https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/compute-stick/install-lys.sh
sudo sh install-lys.sh
```
Tid og lysstyrke rettes i `/etc/tavle-lys.conf` (derefter `sudo systemctl restart tavle-lys`). Fjernes igen med `sudo sh install-lys.sh fjern`.

## 3. Kortet
```yaml
kiosk:
  exit: shell_command.tavle_luk_kiosk
  start: shell_command.tavle_start_kiosk
  reboot: shell_command.tavle_genstart
  poweroff: shell_command.tavle_sluk
```

**Skjult skærm-menu:** hold fingeren på uret i 3 sekunder (`admin_hold_seconds`). Er `adult_pin` sat, skal koden tastes. Menuen har Genindlæs, Skærmtastatur til/fra, Vis Home Assistants menuer (`?disable_km`) og, når `kiosk:` er sat, Afslut kiosk, Start kiosk igen, Genstart og Sluk.

**Skærmtastatur:** dansk tastatur (æ, ø, å) i bunden af skærmen, når man trykker i et tekstfelt (indkøb, besked til alle, musiksøgning). Slås til pr. skærm i skærm-menuen eller med `?ft_keyboard=1` i adressen (gemmes i browseren). `keyboard: true` slår det til på alle skærme, `keyboard: false` helt fra.

# Familietavlen på en lille Linux-pc som vægskærm

Til fx en Intel Compute Stick eller mini-pc med Debian 13 og Xfce, tilsluttet en (touch)skærm.

## 1. Kiosk på skærm-pc'en
Forudsætter automatisk login (LightDM) og at tavlen virker i Chromium, når man er logget ind i HA én gang.

```sh
wget -q https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/compute-stick/install.sh
sudo sh install.sh http://<home-assistant-ip>:<port>/familie-tavle
```

Det giver
- `tavle-kiosk`: tavlen i fuld skærm ved login; browseren startes igen, hvis den lukker uventet; ingen pauseskærm eller skærmslukning. Den venter på Home Assistant ved start og genindlæser selv tavlen efter et netværksudfald.
- Udfald står i loggen med Wi-Fi-signal: `journalctl -t tavle-net`. `sh netcheck.sh` samler det, der skal til for at finde årsagen.
- `tavle-ctl luk | start | genstart | sluk`: styring lokalt eller fra Home Assistant.
- `tavle-nat`: slukker skærmen kl. 00-05, når den ikke er rørt i 60 minutter, og tænder den kl. 5. Ret tiderne i `/etc/tavle-nat.conf`. `tavle-ctl start` vækker den før tid; et tryk på glasset gør det ikke på alle skærme.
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

## 2b. Skru ned for baggrundslyset om natten (valgfrit)
Kræver en skærm, der kan styres over HDMI (DDC/CI). Skærmen går ikke i dvale, så tryk virker stadig. Tider og lysstyrke rettes i `/etc/tavle-natlys.conf`.

```sh
wget -qO install-natlys.sh https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/compute-stick/install-natlys.sh && sudo sh install-natlys.sh
```
Fjernes igen med `sudo sh install-natlys.sh fjern`.

## 3. Kortet
```yaml
kiosk:
  exit: shell_command.tavle_luk_kiosk
  start: shell_command.tavle_start_kiosk
  reboot: shell_command.tavle_genstart
  poweroff: shell_command.tavle_sluk
```

**Skjult skærm-menu:** hold fingeren på uret i 3 sekunder (`admin_hold_seconds`). Er `adult_pin` sat, skal koden tastes. Menuen har Genindlæs, Skærmtastatur til/fra, Vis Home Assistants menuer (`?disable_km`) og, når `kiosk:` er sat, Afslut kiosk, Start kiosk igen, Genstart og Sluk.

**Pauseskærm:** sort skærm med ur, dato og den musik, der spiller. Kommer efter 10 minutter uden berøring (`screensaver: { minutes: 10 }`), og et tryk lukker den. Slås til pr. skærm i skærm-menuen eller med `?ft_saver=1` i adressen.

**Natdæmpning:** `screensaver: { minutes: 5, night: { from: "00:00", to: "05:30", percent: 2 } }` lader ur, dato og musik lyse med 2 % i tidsrummet. Et tryk viser tavlen med fuld lysstyrke, indtil pauseskærmen kommer igen. Baggrundslyset skrues ned med `install-natlys.sh` (2b). "Vis natskærm nu" i skærm-menuen viser den om dagen.

**Skærmtastatur:** dansk tastatur (æ, ø, å) i bunden af skærmen, når man trykker i et tekstfelt (indkøb, besked til alle, musiksøgning). Slås til pr. skærm i skærm-menuen eller med `?ft_keyboard=1` i adressen (gemmes i browseren). `keyboard: true` slår det til på alle skærme, `keyboard: false` helt fra.

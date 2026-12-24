#!/bin/sh
# Familietavle på en lille Linux-pc (Debian + Xfce) som vægskærm.
#
# Brug (på skærm-pc'en, som den bruger der logger ind på skrivebordet):
#   sudo sh install.sh http://<home-assistant-ip>:<port>/familie-tavle
#
# Scriptet
#   - starter tavlen i Chromium i fuld skærm ved login og genstarter browseren, hvis den lukker uventet,
#   - venter på Home Assistant ved start og genindlæser selv tavlen, når netværket har været væk,
#   - slår pauseskærm og skærmslukning fra,
#   - lægger "Start tavlen" i programmenuen (kan trykkes på en touchskærm),
#   - slukker skærmen om natten, når den ikke bruges (tider i /etc/tavle-nat.conf),
#   - gør klar til, at Home Assistant kan lukke/starte kiosken og genstarte/slukke skærmen via SSH.
# Det kan køres igen uden skade (fx med en ny adresse). Uden adresse beholdes den gamle.
set -eu

URL="${1:-}"
[ -n "$URL" ] || [ ! -f /etc/tavle-kiosk.conf ] || URL="$(. /etc/tavle-kiosk.conf; echo "$URL")"
if [ -z "$URL" ]; then
  echo "Brug: sudo sh install.sh http://<home-assistant-ip>:<port>/familie-tavle" >&2
  exit 1
fi
if [ "$(id -u)" -ne 0 ]; then
  echo "Kør scriptet med sudo." >&2
  exit 1
fi
U="${SUDO_USER:-}"
if [ -z "$U" ] || [ "$U" = root ]; then
  echo "Kør scriptet med sudo fra den almindelige bruger (ikke som root)." >&2
  exit 1
fi
H="$(getent passwd "$U" | cut -d: -f6)"

command -v chromium >/dev/null 2>&1 || { echo "Installerer Chromium …"; apt-get install -y chromium; }

# --- indstillinger ---
cat > /etc/tavle-kiosk.conf <<CONF
# Adressen på tavlen. Ret her og genstart, eller kør install.sh igen.
URL="$URL"
# Sekunder der ventes efter login, så netværket er oppe.
START_DELAY=8
# Sekunder mellem hvert tjek af, om Home Assistant kan nås.
TJEK=10
CONF

# --- kiosk-starter ---
command -v wget >/dev/null 2>&1 || apt-get install -y wget
# Skrives til en ny fil, så en kiosk, der allerede kører, ikke får ændret sit script undervejs.
cat > /usr/local/bin/tavle-kiosk.ny <<'SCRIPT'
#!/bin/sh
# Starter familietavlen i Chromium i fuld skærm. Lukker browseren uventet, startes den igen.
# Har Home Assistant været væk, startes browseren igen, når den kan nås (fejlsider og "Indlæser" hænger ellers).
# Udfald skrives i loggen: journalctl -t tavle-net
# "tavle-ctl luk" stopper løkken.
. /etc/tavle-kiosk.conf
RUN="/run/user/$(id -u)"; [ -d "$RUN" ] || RUN=/tmp
STOP="$RUN/tavle-kiosk.stop"
rm -f "$STOP"
exec 9>"$RUN/tavle-kiosk.lock"
flock -n 9 || exit 0   # kører allerede
[ "${1:-}" = nu ] || sleep "${START_DELAY:-8}"

# Ingen pauseskærm og ingen skærmslukning.
xset s off -dpms s noblank 2>/dev/null || true
xfconf-query -c xfce4-power-manager -p /xfce4-power-manager/dpms-enabled -n -t bool -s false 2>/dev/null || true
xfconf-query -c xfce4-power-manager -p /xfce4-power-manager/blank-on-ac -n -t int -s 0 2>/dev/null || true
xfconf-query -c xfce4-screensaver -p /saver/enabled -n -t bool -s false 2>/dev/null || true
xfconf-query -c xfce4-screensaver -p /lock/enabled -n -t bool -s false 2>/dev/null || true

ha_svarer() { wget -q -T 5 -t 1 -O /dev/null "$URL" 2>/dev/null; }
net_log() {
  DB="$(awk 'NR == 3 { sub(/\.$/, "", $4); print $4 }' /proc/net/wireless 2>/dev/null)"
  GW="$(ip route 2>/dev/null | awk '/^default/ { print $3; exit }')"
  if [ -z "$GW" ]; then R="ingen rute"; elif ping -c 1 -W 2 "$GW" >/dev/null 2>&1; then R="svarer"; else R="svarer ikke"; fi
  logger -t tavle-net "$1 (Wi-Fi-signal: ${DB:-intet} dBm, router: $R)" || true
}
START="$RUN/tavle-kiosk.start"
vagt() {
  FEJL=0; OK=0; BRUDT=0; SIDST=0
  while :; do
    sleep "${TJEK:-10}"
    if ha_svarer; then
      FEJL=0
      [ "$BRUDT" = 1 ] || continue
      OK=$((OK + 1)); [ "$OK" -ge 2 ] || continue
      BRUDT=0
      if [ "$(stat -c %Y "$START" 2>/dev/null || echo 0)" -gt "$SIDST" ]; then
        net_log "Home Assistant svarer igen"; continue   # browseren er allerede startet efter udfaldet
      fi
      net_log "Home Assistant svarer igen, tavlen genindlæses"
      P="$(pgrep -o -x chromium)" || continue
      pkill -x chromium; sleep 10
      kill -9 "$P" 2>/dev/null || true
    else
      OK=0; FEJL=$((FEJL + 1)); SIDST="$(date +%s)"
      [ "$BRUDT" = 0 ] || continue
      # Et enkelt kort udfald klarer tavlen selv, men ikke mens siden er ved at blive indlæst.
      SIDEN=$(( $(date +%s) - $(stat -c %Y "$START" 2>/dev/null || echo 0) ))
      if [ "$FEJL" -ge 2 ] || [ "$SIDEN" -lt 60 ]; then BRUDT=1; net_log "Home Assistant kan ikke nås"; fi
    fi
  done
}
V=""
trap '[ -z "$V" ] || kill "$V" 2>/dev/null' EXIT
trap 'exit 0' HUP INT TERM

PREF="$HOME/.config/chromium/Default/Preferences"
VENTET=0
while [ ! -f "$STOP" ]; do
  if ! ha_svarer; then
    [ "$VENTET" = 1 ] || { VENTET=1; net_log "Venter på Home Assistant før start"; }
    sleep 3; continue
  fi
  VENTET=0
  touch "$START"
  [ -n "$V" ] || { vagt 9>&- & V=$!; }
  # Undgå "Chromium blev ikke lukket korrekt"-boblen efter strømsvigt eller "luk".
  [ -f "$PREF" ] && sed -i 's/"exited_cleanly":false/"exited_cleanly":true/; s/"exit_type":"[^"]*"/"exit_type":"Normal"/' "$PREF" || true
  chromium --kiosk --noerrdialogs --disable-session-crashed-bubble --disable-infobars \
    --password-store=basic --check-for-update-interval=31536000 \
    --overscroll-history-navigation=0 --disable-pinch "$URL" >/dev/null 2>&1 || true
  [ -f "$STOP" ] && break
  sleep 3
done
SCRIPT

# --- styring (kaldes af Home Assistant via SSH eller lokalt) ---
cat > /usr/local/bin/tavle-ctl <<'SCRIPT'
#!/bin/sh
# tavle-ctl luk | start | genstart | sluk
# Via SSH fra Home Assistant er nøglen låst til dette script (se authorized_keys).
CMD="${SSH_ORIGINAL_COMMAND:-${1:-}}"
RUN="/run/user/$(id -u)"; [ -d "$RUN" ] || RUN=/tmp
export DISPLAY="${DISPLAY:-:0}" XAUTHORITY="${XAUTHORITY:-$HOME/.Xauthority}"
[ -S "$RUN/bus" ] && export DBUS_SESSION_BUS_ADDRESS="${DBUS_SESSION_BUS_ADDRESS:-unix:path=$RUN/bus}"
case "$CMD" in
  luk)
    touch "$RUN/tavle-kiosk.stop"
    pkill -x chromium || true
    echo "Kiosk lukket." ;;
  start)
    rm -f "$RUN/tavle-kiosk.stop"
    touch "$RUN/tavle-nat.vaek"   # tæller som aktivitet, så nattesluk venter en time igen
    xset dpms force on 2>/dev/null || true
    setsid -f /usr/local/bin/tavle-kiosk nu >/dev/null 2>&1 < /dev/null
    echo "Kiosk startet." ;;
  genstart)
    sudo -n /usr/bin/systemctl reboot ;;
  sluk)
    sudo -n /usr/bin/systemctl poweroff ;;
  *)
    echo "Ukendt kommando: '$CMD'. Brug luk, start, genstart eller sluk." >&2
    exit 2 ;;
esac
SCRIPT

# --- nattesluk ---
command -v xprintidle >/dev/null 2>&1 || apt-get install -y xprintidle
command -v xset >/dev/null 2>&1 || apt-get install -y x11-xserver-utils
[ -f /etc/tavle-nat.conf ] || cat > /etc/tavle-nat.conf <<'CONF'
# Ret her, og kør derefter: sudo systemctl restart tavle-nat
# Skærmen må være slukket i dette tidsrum (TT:MM) ...
FRA=00:00
TIL=05:00
# ... når der er gået så mange minutter siden sidste berøring.
PAUSE=60
CONF
cat > /usr/local/bin/tavle-nat <<'SCRIPT'
#!/bin/sh
# Slukker skærmen om natten, når den ikke er rørt i PAUSE minutter, og tænder den igen ved TIL.
# En skærm, der sover, mærker ikke altid berøring. Den vækkes med "tavle-ctl start".
. "${TAVLE_NAT_CONF:-/etc/tavle-nat.conf}"
RUN="${TAVLE_RUN:-/run/user/$(id -u)}"; [ -d "$RUN" ] || RUN=/tmp
WAKE="$RUN/tavle-nat.vaek"
minut() { echo "$1" | awk -F: '{ print $1 * 60 + $2 }'; }
F="$(minut "$FRA")"; T="$(minut "$TIL")"

runde() {
  M="$(minut "$(date +%H:%M)")"
  if [ "$F" -le "$T" ]; then
    NAT=0; [ "$M" -ge "$F" ] && [ "$M" -lt "$T" ] && NAT=1
  else
    NAT=1; [ "$M" -lt "$F" ] && [ "$M" -ge "$T" ] && NAT=0
  fi
  IDLE="$(xprintidle)" || exit 1   # ingen skærm endnu: systemd prøver igen
  IDLE=$((IDLE / 1000))
  if [ -f "$WAKE" ]; then
    W=$(( $(date +%s) - $(stat -c %Y "$WAKE") ))
    [ "$W" -ge 0 ] && [ "$W" -lt "$IDLE" ] && IDLE="$W"
  fi
  SOVER=0; xset q | grep -q 'Monitor is \(Off\|in\)' && SOVER=1
  if [ "$NAT" = 1 ] && [ "$IDLE" -ge $((PAUSE * 60)) ]; then
    [ "$SOVER" = 1 ] || { echo "Slukker skærmen."; xset +dpms dpms 0 0 0; xset dpms force off; }
  elif [ "$SOVER" = 1 ]; then
    echo "Tænder skærmen."; xset dpms force on; xset -dpms
  fi
}

if [ "${1:-}" = en-gang ]; then runde; exit 0; fi
while :; do runde; sleep 15; done
SCRIPT
chmod 755 /usr/local/bin/tavle-nat
cat > /etc/systemd/system/tavle-nat.service <<UNIT
[Unit]
Description=Slukker tavlens skærm om natten
After=display-manager.service
StartLimitIntervalSec=0

[Service]
User=$U
Environment=DISPLAY=:0 XAUTHORITY=$H/.Xauthority
ExecStart=/usr/local/bin/tavle-nat
Restart=always
RestartSec=10

[Install]
WantedBy=graphical.target
UNIT
systemctl daemon-reload
systemctl enable tavle-nat
systemctl restart tavle-nat

# --- tilføj Home Assistants offentlige SSH-nøgle (læses fra stdin) ---
cat > /usr/local/bin/tavle-tilfoej-ha-noegle <<'SCRIPT'
#!/bin/sh
# Bruges fra Home Assistant:  cat noegle.pub | ssh <bruger>@<skærm-ip> tavle-tilfoej-ha-noegle
# Nøglen må kun køre tavle-ctl (ingen skal, ingen videresendelse).
set -eu
read -r KEY
case "$KEY" in
  ssh-ed25519\ *|ssh-rsa\ *|ecdsa-sha2-*) ;;
  *) echo "Det ligner ikke en offentlig SSH-nøgle." >&2; exit 1 ;;
esac
mkdir -p "$HOME/.ssh"; chmod 700 "$HOME/.ssh"
AK="$HOME/.ssh/authorized_keys"; touch "$AK"; chmod 600 "$AK"
LINE="restrict,command=\"/usr/local/bin/tavle-ctl\" $KEY"
grep -qxF "$LINE" "$AK" || echo "$LINE" >> "$AK"
echo "Home Assistants nøgle er tilføjet (kun tavle-ctl)."
SCRIPT
chmod 755 /usr/local/bin/tavle-kiosk.ny
mv /usr/local/bin/tavle-kiosk.ny /usr/local/bin/tavle-kiosk
chmod 755 /usr/local/bin/tavle-ctl /usr/local/bin/tavle-tilfoej-ha-noegle

# --- må genstarte/slukke uden adgangskode (kun disse to kommandoer) ---
SUD="/etc/sudoers.d/tavle-ctl"
printf '%s ALL=(root) NOPASSWD: /usr/bin/systemctl reboot, /usr/bin/systemctl poweroff\n' "$U" > "$SUD.tmp"
chmod 440 "$SUD.tmp"
if visudo -cf "$SUD.tmp" >/dev/null; then mv "$SUD.tmp" "$SUD"; else rm -f "$SUD.tmp"; echo "sudoers-filen kunne ikke valideres; genstart/sluk fra HA virker ikke." >&2; fi

# --- autostart ved login + menupunkt ---
install -d -o "$U" -g "$U" "$H/.config" "$H/.config/autostart"
cat > "$H/.config/autostart/tavle.desktop" <<'DESK'
[Desktop Entry]
Type=Application
Name=Tavle
Comment=Familietavlen i fuld skærm
Exec=/usr/local/bin/tavle-kiosk
X-GNOME-Autostart-enabled=true
DESK
chown "$U:$U" "$H/.config/autostart/tavle.desktop"
cat > /usr/share/applications/tavle-start.desktop <<'DESK'
[Desktop Entry]
Type=Application
Name=Start tavlen
Comment=Åbn familietavlen i fuld skærm igen
Exec=/usr/local/bin/tavle-ctl start
Icon=view-fullscreen
Categories=Utility;
DESK

echo
echo "Færdig. Tavlen starter ved næste login (adresse: $URL)."
echo "Start den nu med:  tavle-ctl start"
sleep 3
echo "Nattesluk: $(systemctl is-active tavle-nat) (klokken er $(date +%H:%M))"

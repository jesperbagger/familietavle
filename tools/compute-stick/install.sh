#!/bin/sh
# Familietavle på en lille Linux-pc (Debian + Xfce) som vægskærm.
#
# Brug (på skærm-pc'en, som den bruger der logger ind på skrivebordet):
#   sudo sh install.sh http://<home-assistant-ip>:<port>/familie-tavle
#
# Scriptet
#   - starter tavlen i Chromium i fuld skærm ved login og genstarter browseren, hvis den lukker uventet,
#   - slår pauseskærm og skærmslukning fra,
#   - lægger "Start tavlen" i programmenuen (kan trykkes på en touchskærm),
#   - gør klar til, at Home Assistant kan lukke/starte kiosken og genstarte/slukke skærmen via SSH.
# Det kan køres igen uden skade (fx med en ny adresse).
set -eu

URL="${1:-}"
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
CONF

# --- kiosk-starter ---
cat > /usr/local/bin/tavle-kiosk <<'SCRIPT'
#!/bin/sh
# Starter familietavlen i Chromium i fuld skærm. Lukker browseren uventet, startes den igen.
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

PREF="$HOME/.config/chromium/Default/Preferences"
while [ ! -f "$STOP" ]; do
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
chmod 755 /usr/local/bin/tavle-kiosk /usr/local/bin/tavle-ctl /usr/local/bin/tavle-tilfoej-ha-noegle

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

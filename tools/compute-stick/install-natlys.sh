#!/bin/sh
# Skruer ned for skærmens baggrundslys om natten (DDC/CI over HDMI) og op igen om morgenen.
# Skærmen går ikke i dvale, så tryk virker hele natten.
#
# Brug (på skærm-pc'en):   sudo sh install-natlys.sh
# Fjern igen:              sudo sh install-natlys.sh fjern
set -eu
if [ "$(id -u)" -ne 0 ]; then echo "Kør scriptet med sudo." >&2; exit 1; fi

if [ "${1:-}" = fjern ]; then
  systemctl disable --now tavle-natlys.timer 2>/dev/null || true
  [ ! -x /usr/local/bin/tavle-natlys ] || /usr/local/bin/tavle-natlys dag || echo "Lyset kunne ikke sættes tilbage. Brug skærmens egne knapper." >&2
  rm -f /etc/systemd/system/tavle-natlys.service /etc/systemd/system/tavle-natlys.timer /usr/local/bin/tavle-natlys /etc/tavle-natlys.conf /etc/modules-load.d/tavle-natlys.conf
  rm -rf /var/lib/tavle-natlys
  systemctl daemon-reload
  echo "Natlyset er fjernet."
  exit 0
fi

command -v ddcutil >/dev/null 2>&1 || apt-get install -y ddcutil
echo i2c-dev > /etc/modules-load.d/tavle-natlys.conf
modprobe i2c-dev || true

[ -f /etc/tavle-natlys.conf ] || cat > /etc/tavle-natlys.conf <<'CONF'
# Ret her. Ændringen slår igennem inden for 5 minutter.
FRA=00:00
TIL=05:30
# Baggrundslys om natten, 0-100. Dagens værdi huskes og sættes tilbage om morgenen.
LYS=0
CONF

cat > /usr/local/bin/tavle-natlys <<'SCRIPT'
#!/bin/sh
# tavle-natlys [nat|dag]   Uden ord bestemmer klokken. $GEMT holder dagens værdi, og $GEMT.ok findes, når skærmen har bekræftet natlyset.
. "${TAVLE_NATLYS_CONF:-/etc/tavle-natlys.conf}"
GEMT="${TAVLE_NATLYS_GEMT:-/var/lib/tavle-natlys/dag}"
minut() { echo "$1" | awk -F: '{ print $1 * 60 + $2 }'; }
saet() {
  for _ in 1 2 3; do ddcutil setvcp 10 "$1" && return 0; sleep 1; done
  echo "Skærmen svarer ikke. Prøver igen om 5 minutter." >&2; return 1
}
HVAD="${1:-}"
if [ -z "$HVAD" ]; then
  M="$(minut "$(date +%H:%M)")"; F="$(minut "$FRA")"; T="$(minut "$TIL")"; HVAD=dag
  if [ "$F" -le "$T" ]; then
    if [ "$M" -ge "$F" ] && [ "$M" -lt "$T" ]; then HVAD=nat; fi
  elif [ "$M" -ge "$F" ] || [ "$M" -lt "$T" ]; then HVAD=nat; fi
fi
if [ "$HVAD" = nat ]; then
  [ ! -f "$GEMT.ok" ] || exit 0
  # Skærmen kan være skruet ned, selv om svaret gik tabt. Derfor glemmes dagens værdi aldrig før om morgenen.
  if [ -f "$GEMT" ]; then NU="$(cat "$GEMT")"
  else NU="$(ddcutil getvcp 10 --brief | awk '$1 == "VCP" && $2 == "10" { print $4 }')"; fi
  case "$NU" in ''|*[!0-9]*) echo "Kan ikke læse skærmens lysstyrke. Prøver igen om 5 minutter." >&2; exit 1 ;; esac
  [ "$NU" -gt "$LYS" ] || exit 0
  mkdir -p "$(dirname "$GEMT")"; echo "$NU" > "$GEMT"
  saet "$LYS" || exit 1
  touch "$GEMT.ok"
  echo "Nat: baggrundslys $NU -> $LYS."
elif [ -f "$GEMT" ]; then
  D="$(cat "$GEMT")"
  saet "$D" || exit 1
  rm -f "$GEMT" "$GEMT.ok"
  echo "Dag: baggrundslys $D."
fi
SCRIPT
chmod 755 /usr/local/bin/tavle-natlys

cat > /etc/systemd/system/tavle-natlys.service <<'UNIT'
[Unit]
Description=Tavlens baggrundslys om natten

[Service]
Type=oneshot
ExecStart=/usr/local/bin/tavle-natlys
UNIT
cat > /etc/systemd/system/tavle-natlys.timer <<'UNIT'
[Unit]
Description=Tjekker tavlens baggrundslys hvert 5. minut

[Timer]
OnCalendar=*:0/5
AccuracySec=1s

[Install]
WantedBy=timers.target
UNIT
systemctl daemon-reload
systemctl enable --now tavle-natlys.timer

echo "Prøver nu: skærmen skrues ned i 5 sekunder."
if /usr/local/bin/tavle-natlys nat; then
  sleep 5
  /usr/local/bin/tavle-natlys dag
  . /etc/tavle-natlys.conf
  echo "Færdig. Baggrundslyset er $LYS fra kl. $FRA til $TIL (ret i /etc/tavle-natlys.conf)."
else
  echo "Skærmens lys kunne ikke styres. Tjek med: sudo ddcutil detect" >&2
  exit 1
fi

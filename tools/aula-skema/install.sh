#!/usr/bin/env bash
# Installerer aula-skema på en server, der allerede kører aula-mcp (Aula-huskeliste).
# Henter skoleskemaet hver halve time og sender det til Home Assistant som sensor.skoleskema_<navn>.
#
# Kør på serveren:
#   curl -fsSL https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/aula-skema/install.sh | sudo bash
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "Kør med sudo."; exit 1; }
SRC="${AULA_SKEMA_SRC:-https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/aula-skema}"
ENVF=/etc/aula-huskeliste/skema.env

systemctl is-active --quiet aula-mcp || { echo "aula-mcp kører ikke på denne maskine. Installér Aula-huskeliste først."; exit 1; }
id aula >/dev/null 2>&1 || { echo "Brugeren 'aula' findes ikke. Installér Aula-huskeliste først."; exit 1; }

echo "==> Henter scriptet"
install -d -m 755 /usr/local/lib/aula-skema
curl -fsSL "$SRC/aula_skema.py" -o /usr/local/lib/aula-skema/aula_skema.py
chmod 755 /usr/local/lib/aula-skema/aula_skema.py

if [ ! -f "$ENVF" ] || [ "${AULA_SKEMA_RECONFIGURE:-}" = 1 ]; then
  echo "==> Indstillinger (gemmes kun på denne server, i $ENVF)"
  read -r -p "Home Assistant-adresse (fx https://xxxx.ui.nabu.casa): " HA_URL </dev/tty
  read -r -s -p "Langtidsholdbart adgangstoken fra HA (vises ikke, når du indsætter): " HA_TOKEN </dev/tty; echo
  read -r -p "Børn, fx sigurd=5064449 (tom = alle børn i Aula): " SKEMA_BOERN </dev/tty
  install -d -m 700 /etc/aula-huskeliste
  umask 077
  printf 'HA_URL=%s\nHA_TOKEN=%s\nSKEMA_BOERN=%s\n' "${HA_URL%/}" "$HA_TOKEN" "$SKEMA_BOERN" > "$ENVF"
  chown aula:aula "$ENVF"; chmod 600 "$ENVF"
else
  echo "==> Beholder indstillingerne i $ENVF (sæt AULA_SKEMA_RECONFIGURE=1 for at ændre dem)"
fi

cat > /etc/systemd/system/aula-skema.service <<UNIT
[Unit]
Description=Skoleskema fra Aula til Home Assistant
After=aula-mcp.service network-online.target
Wants=network-online.target

[Service]
Type=oneshot
User=aula
Group=aula
EnvironmentFile=$ENVF
ExecStart=/usr/bin/python3 -I /usr/local/lib/aula-skema/aula_skema.py
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=full
ProtectHome=true
UNIT

cat > /etc/systemd/system/aula-skema.timer <<UNIT
[Unit]
Description=Hent skoleskema hver halve time

[Timer]
OnBootSec=2min
OnCalendar=*:05/30
Persistent=true

[Install]
WantedBy=timers.target
UNIT

systemctl daemon-reload
systemctl enable --now aula-skema.timer >/dev/null
echo "==> Første kørsel"
if systemctl start aula-skema.service; then
  journalctl -u aula-skema -n 5 --no-pager -o cat
  echo; echo "Færdig. Skemaet opdateres hver halve time. Se status: systemctl status aula-skema.timer"
else
  journalctl -u aula-skema -n 20 --no-pager -o cat
  echo; echo "Første kørsel fejlede. Se fejlen ovenfor."
  exit 1
fi

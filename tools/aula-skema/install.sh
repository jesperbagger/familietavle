#!/usr/bin/env bash
# Installerer aula-skema på en server, der allerede kører aula-mcp (fx Aula-huskeliste).
# Henter skoleskema og komme/gå fra Aula og sender dem til Home Assistant (sensor.skoleskema_<navn>, sensor.kommegaa_<navn>).
#
# Kør på serveren:
#   curl -fsSL https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/aula-skema/install.sh | sudo bash
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "Kør med sudo."; exit 1; }
SRC="${AULA_SKEMA_SRC:-https://raw.githubusercontent.com/jesperbagger/familietavle/main/tools/aula-skema}"
ENVF=/etc/aula-skema/skema.env

systemctl is-active --quiet aula-mcp || { echo "aula-mcp kører ikke på denne maskine. Installér Aula-huskeliste først."; exit 1; }

# Find hvor aula-mcp lytter (ældre installationer kan have andre indstillinger).
SVC_ENV=$(systemctl show -p Environment --value aula-mcp 2>/dev/null || true)
MCP_HOST=$(printf '%s\n' $SVC_ENV | sed -n 's/^AULA_MCP_HOST=//p' | tail -1)
MCP_PORT=$(printf '%s\n' $SVC_ENV | sed -n 's/^AULA_MCP_PORT=//p' | tail -1)
MCP_HOST=${MCP_HOST:-127.0.0.1}; [ "$MCP_HOST" = "0.0.0.0" ] && MCP_HOST=127.0.0.1
MCP_PORT=${MCP_PORT:-7878}
AULA_MCP_URL="http://$MCP_HOST:$MCP_PORT/mcp"
if ! curl -sS --max-time 5 -o /dev/null "http://$MCP_HOST:$MCP_PORT/" 2>/dev/null; then
  echo "Kunne ikke nå aula-mcp på http://$MCP_HOST:$MCP_PORT. Send dette til Claude:"
  systemctl show -p User -p ExecStart aula-mcp | sed 's/argv\[\]=//'
  ss -ltnp 2>/dev/null | grep -iE 'aula|node|7878' || true
  exit 1
fi
echo "==> aula-mcp svarer på http://$MCP_HOST:$MCP_PORT"

# Scriptet kører som en lille systembruger uden login.
RUN_USER=aula-skema
id "$RUN_USER" >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin "$RUN_USER"

echo "==> Henter scriptet"
install -d -m 755 /usr/local/lib/aula-skema
curl -fsSL "$SRC/aula_skema.py" -o /usr/local/lib/aula-skema/aula_skema.py
chmod 755 /usr/local/lib/aula-skema/aula_skema.py

if [ ! -f "$ENVF" ] || [ "${AULA_SKEMA_RECONFIGURE:-}" = 1 ]; then
  echo "==> Indstillinger (gemmes kun på denne server, i $ENVF)"
  read -r -p "Home Assistant-adresse (fx https://xxxx.ui.nabu.casa): " HA_URL </dev/tty
  read -r -s -p "Langtidsholdbart adgangstoken fra HA (vises ikke, når du indsætter): " HA_TOKEN </dev/tty; echo
  read -r -p "Børn til skema, fx sigurd=5064449 (tom = alle børn i Aula): " SKEMA_BOERN </dev/tty
  read -r -p "Børn til komme/gå, fx gry=111,sigurd=222 (tom = samme som skema): " KOMMEGAA_BOERN </dev/tty
  install -d -m 755 /etc/aula-skema
  umask 077
  printf 'HA_URL=%s\nHA_TOKEN=%s\nSKEMA_BOERN=%s\nKOMMEGAA_BOERN=%s\nAULA_MCP_URL=%s\n' "${HA_URL%/}" "$HA_TOKEN" "$SKEMA_BOERN" "$KOMMEGAA_BOERN" "$AULA_MCP_URL" > "$ENVF"
else
  echo "==> Beholder indstillingerne i $ENVF (sæt AULA_SKEMA_RECONFIGURE=1 for at ændre dem)"
  if ! grep -q '^KOMMEGAA_BOERN=' "$ENVF"; then
    read -r -p "Børn til komme/gå, fx gry=111,sigurd=222 (tom = samme som skema): " KOMMEGAA_BOERN </dev/tty
    printf 'KOMMEGAA_BOERN=%s\n' "$KOMMEGAA_BOERN" >> "$ENVF"
  fi
fi
chown "$RUN_USER:$RUN_USER" "$ENVF"; chmod 600 "$ENVF"

cat > /etc/systemd/system/aula-skema.service <<UNIT
[Unit]
Description=Skoleskema fra Aula til Home Assistant
After=aula-mcp.service network-online.target
Wants=network-online.target

[Service]
Type=oneshot
User=$RUN_USER
Group=$RUN_USER
EnvironmentFile=$ENVF
ExecStart=/usr/bin/python3 -I /usr/local/lib/aula-skema/aula_skema.py
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=full
ProtectHome=true
UNIT

cat > /etc/systemd/system/aula-skema.timer <<UNIT
[Unit]
Description=Hent skoleskema og komme/gå (hvert 10. minut i dagtimerne)

[Timer]
OnBootSec=2min
OnCalendar=*-*-* 06..17:00/10:00
OnCalendar=*-*-* 18..23:05:00
OnCalendar=*-*-* 00..05:05:00
Persistent=true

[Install]
WantedBy=timers.target
UNIT

systemctl daemon-reload
systemctl enable --now aula-skema.timer >/dev/null
echo "==> Første kørsel"
if systemctl start aula-skema.service; then
  journalctl -u aula-skema -n 5 --no-pager -o cat
  echo; echo "Færdig. Opdateres hvert 10. min kl. 6-18, ellers hver time. Se status: systemctl status aula-skema.timer"
else
  journalctl -u aula-skema -n 20 --no-pager -o cat
  echo; echo "Første kørsel fejlede. Se fejlen ovenfor."
  exit 1
fi

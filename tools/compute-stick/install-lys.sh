#!/bin/sh
# Dæmper tavlens skærm efter 10 minutter uden berøring; første tryk vækker den.
#
# Brug (på skærm-pc'en, i samme mappe som filen tavle-lys):
#   sudo sh install-lys.sh
# Fjern igen:
#   sudo sh install-lys.sh fjern
set -eu

if [ "$(id -u)" -ne 0 ]; then
  echo "Kør scriptet med sudo." >&2
  exit 1
fi
if [ "${1:-}" = fjern ]; then
  systemctl disable --now tavle-lys 2>/dev/null || true
  rm -f /etc/systemd/system/tavle-lys.service /usr/local/bin/tavle-lys /etc/tavle-lys.conf /etc/modules-load.d/tavle-lys.conf
  systemctl daemon-reload
  echo "Dæmpningen er fjernet."
  exit 0
fi
U="${SUDO_USER:-}"
if [ -z "$U" ] || [ "$U" = root ]; then
  echo "Kør scriptet med sudo fra den almindelige bruger (ikke som root)." >&2
  exit 1
fi
H="$(getent passwd "$U" | cut -d: -f6)"
SRC="$(dirname "$0")/tavle-lys"
[ -f "$SRC" ] || { echo "Filen tavle-lys mangler ved siden af scriptet." >&2; exit 1; }

apt-get install -y python3 ddcutil x11-xserver-utils

install -m 755 "$SRC" /usr/local/bin/tavle-lys
echo i2c-dev > /etc/modules-load.d/tavle-lys.conf
modprobe i2c-dev || true

[ -f /etc/tavle-lys.conf ] || cat > /etc/tavle-lys.conf <<'CONF'
# Ret her, og kør derefter: sudo systemctl restart tavle-lys
# Minutter uden berøring, før skærmen dæmpes.
MINUTTER=10
# Billedets lysstyrke, når den er dæmpet: 0 = sort, 0.2 = svagt, 1 = normalt.
BILLEDE=0
# Baggrundslys (0-100), dæmpet og normalt. "Normalt" bruges kun, hvis skærmens egen værdi ikke kan læses.
BAGGRUND=0
BAGGRUND_NORMAL=50
CONF

cat > /etc/systemd/system/tavle-lys.service <<UNIT
[Unit]
Description=Dæmper tavlens skærm, når den ikke bruges
After=display-manager.service

[Service]
Environment=DISPLAY=:0 XAUTHORITY=$H/.Xauthority
ExecStart=/usr/local/bin/tavle-lys
Restart=always
RestartSec=5

[Install]
WantedBy=graphical.target
UNIT
systemctl daemon-reload
systemctl enable tavle-lys
systemctl restart tavle-lys
sleep 8
systemctl --no-pager --lines=5 status tavle-lys || true

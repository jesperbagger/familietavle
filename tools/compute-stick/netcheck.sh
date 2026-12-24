#!/bin/sh
# Viser, hvorfor skærm-pc'en mister netværket. Læser kun, ændrer intet. Viser ikke Wi-Fi-koden.
# Brug: sudo sh netcheck.sh
echo "== Tid og oppetid"; date; uptime
echo "== Netkort"
for d in /sys/class/net/*/wireless; do [ -e "$d" ] || continue
  i="$(basename "$(dirname "$d")")"
  echo "$i driver: $(basename "$(readlink -f "/sys/class/net/$i/device/driver")")"
done
lsusb 2>/dev/null | grep -i -E 'wire|802|wlan|realtek|broadcom'
echo "== Styres af"
for t in NetworkManager wpa_supplicant networking; do echo "$t: $(systemctl is-active "$t")"; done
nmcli -f DEVICE,TYPE,STATE dev 2>/dev/null
echo "== Signal nu"; cat /proc/net/wireless
nmcli -f IN-USE,BSSID,CHAN,RATE,SIGNAL dev wifi list 2>/dev/null | head -15
echo "== Strømsparing på Wi-Fi"
W="$(ls -d /sys/class/net/*/wireless 2>/dev/null | head -1)"; W="${W%/wireless}"; W="${W##*/}"
IW="$(command -v iw || ls /usr/sbin/iw 2>/dev/null)"
if [ -n "$IW" ]; then "$IW" dev "$W" get power_save; else echo "iw er ikke installeret"; fi
grep -rhs powersave /etc/NetworkManager/conf.d /usr/lib/NetworkManager/conf.d
echo "== Ping til routeren (20 stk.)"
G="$(ip route | awk '/^default/ { print $3; exit }')"
[ -n "$G" ] && ping -c 20 -i 0.5 -W 2 "$G" | tail -2
echo "== Hukommelse"; free -m | head -3
echo "== Genstarter i dag"; journalctl --list-boots --no-pager 2>/dev/null | tail -5
echo "== Wi-Fi-hændelser i dag (seneste 45)"
journalctl --since today --no-pager -o short 2>/dev/null \
  | grep -i -E "$W|wpa_supplicant|deauth|disassoc|beacon loss|iwlwifi|brcmf|rtl|r8[0-9]{3}|firmware|under-?voltage|tavle-net" \
  | grep -v -i -E 'psk|passw|sudo' | tail -45

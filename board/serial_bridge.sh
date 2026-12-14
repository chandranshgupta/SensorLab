#!/bin/sh
# Board ke USB serial (ttyGS0) par sunta hai: USB host (Android app) jo sensor lines bheje woh sl_bridge.py ko milti hain
# aur jawab wapas jaate hain. Cable nikle toh loop dobara shuru. Install: server/board_serial_install.js
cd "$(dirname "$0")" || exit 1
exec 9>/tmp/sl_serial.lock
flock -n 9 || exit 0   # pehle se chal raha hai
while true; do
    stty -F /dev/ttyGS0 raw -echo 2>/dev/null && python3 -u sl_bridge.py </dev/ttyGS0 >/dev/ttyGS0
    sleep 1
done

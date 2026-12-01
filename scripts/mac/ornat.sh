#!/bin/bash
# Tayanch sinxronini Mac'ga o'rnatadi (launchd, har 15 daqiqada). Batafsil: docs/avto-sinxron.md
#   bash scripts/mac/ornat.sh               o'rnatish yoki yangilash
#   bash scripts/mac/ornat.sh --olib-tashla  o'chirish (holat va log qoladi)
set -eu

NOM="uz.tayanch.sinxron"
UY="$HOME/Tayanch/00-ai/sinxron"
PLIST="$HOME/Library/LaunchAgents/$NOM.plist"
DOMEN="gui/$(id -u)"

launchctl bootout "$DOMEN/$NOM" 2>/dev/null || true

if [ "${1:-}" = "--olib-tashla" ]; then
  rm -f "$PLIST"
  echo "O'chirildi: $NOM (skript va log $UY da qoldi)"
  exit 0
fi

MANBA="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$UY" "$HOME/Library/LaunchAgents"
cp "$MANBA/sinxron.sh" "$MANBA/a1-dist-tekshir.mjs" "$UY/"
chmod +x "$UY/sinxron.sh" "$UY/a1-dist-tekshir.mjs"

cat > "$PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$NOM</string>
  <key>ProgramArguments</key>
  <array>
    <string>/bin/bash</string>
    <string>$UY/sinxron.sh</string>
  </array>
  <key>StartInterval</key><integer>900</integer>
  <key>RunAtLoad</key><true/>
  <key>ProcessType</key><string>Background</string>
  <key>LowPriorityIO</key><true/>
  <key>Nice</key><integer>10</integer>
  <key>StandardOutPath</key><string>$UY/launchd.log</string>
  <key>StandardErrorPath</key><string>$UY/launchd.log</string>
</dict>
</plist>
EOF
plutil -lint "$PLIST" >/dev/null

launchctl bootstrap "$DOMEN" "$PLIST"
echo "O'rnatildi: $NOM (har 15 daqiqada). Skript: $UY/sinxron.sh, log: $UY/sinxron.log"

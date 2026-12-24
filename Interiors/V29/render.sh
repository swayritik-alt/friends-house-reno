"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --user-data-dir="$(mktemp -d)" --hide-scrollbars --force-device-scale-factor=2 --window-size=1080,1330 --screenshot="$PWD/Plan.png" "file://${PWD// /%20}/Plan.svg" 2>&1 | tail -1
sips -Z 980 Plan.png --out /tmp/check29.png >/dev/null

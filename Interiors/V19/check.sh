node build.cjs && "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --user-data-dir="$(mktemp -d)" --no-first-run --enable-unsafe-swiftshader --hide-scrollbars --window-size=1200,800 --virtual-time-budget=1800 --screenshot=/tmp/room19.png "file://${PWD// /%20}/Room.html#$1" 2>&1 | tail -4
sips -Z 620 /tmp/room19.png --out /tmp/check19.png

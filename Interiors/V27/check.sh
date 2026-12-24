dir=$(mktemp -d)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --user-data-dir="$dir" --no-first-run --enable-unsafe-swiftshader --hide-scrollbars --window-size=1360,880 --virtual-time-budget=4800 --screenshot=/tmp/oak$1.png "file://${PWD// /%20}/Walkthrough.html?clean#$1" 2>&1 | tail -6
sips -Z 840 /tmp/oak$1.png --out /tmp/testoak$1.png >/dev/null

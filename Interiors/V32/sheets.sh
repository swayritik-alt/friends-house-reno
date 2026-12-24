node gallery.cjs
for i in 0 1 2 3; do
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --user-data-dir="$(mktemp -d)" --hide-scrollbars --window-size=1450,1120 --screenshot="$PWD/Angles-$i.png" "file://${PWD// /%20}/sheet$i.html" 2>&1 | tail -1
sips -Z 560 Angles-$i.png --out /tmp/sheet$i.png >/dev/null
done

set -e
for i in "$@"; do
node options.cjs $i
node export.cjs
/tmp/bake24 48 </tmp/roomgeo.bin >ao.bin
node build.cjs
mv Walkthrough.html "$i.html"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --user-data-dir="$(mktemp -d)" --hide-scrollbars --enable-unsafe-swiftshader --window-size=1220,1080 --virtual-time-budget=4000 --screenshot="$PWD/$i.png" "file://${PWD// /%20}/$i.html?clean#6" 2>&1 | tail -1
sips -Z 480 $i.png --out /tmp/corner$i.png >/dev/null
done

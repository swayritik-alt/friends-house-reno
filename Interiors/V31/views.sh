set -e
for i in "$@"; do
bash check.sh $i >/dev/null
cp /tmp/oak$i.png view-$i.png
sips -Z 380 view-$i.png --out /tmp/preview30-$i.png >/dev/null
done

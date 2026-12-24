set -e
out=kitchen-mobile/dist
for n in {1..7}; do
mkdir -p "$out/$n"
cp "/tmp/codex-remote-attachments/01a27e01-ac40-7950-87c4-ef76e134fe61/689B3E74-CC8E-43C3-912A-8C5B3270DB7F/$n-Photo-$n.jpg" "$out/$n/before.jpg"
sips -Z 180 "$out/$n/before.jpg" --out "$out/$n/thumb.jpg" >/dev/null
dir=Kitchen/Angles/$n
if [ "$n" = 2 ]; then dir=Kitchen/Overlays; fi
for file in "$dir"/*.png; do
[ -f "$file" ] || continue
dest="$out/$n/$(basename "$file" .png).jpg"
if [ "$file" -nt "$dest" ]; then sips -s format jpeg -s formatOptions 89 "$file" --out "$dest" >/dev/null; fi
done
done

#!/bin/sh
# Lager kontrollbildene etter run.sh. Bruk: sh review.sh <arbeidsmappe> [classic.glb]
set -e
here=$(cd "$(dirname "$0")" && pwd)
cd "$1"
mkdir -p review
python3 "$here/jaw3.py"
mv jaw.png review/
python3 "$here/lodsheet.py" review/lod.png
for job in beauty-amber lineup views naked parts; do python3 "$here/present.py" "$job"; done
python3 "$here/viewer.py"
if [ -n "$2" ]; then
  for mode in views head clay sil; do python3 "$here/compare.py" out/drake-adult-amber.glb "$2" review/cmp "$mode"; done
fi

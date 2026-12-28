#!/bin/sh
# Bygger Draken fra den oppdelte Tripo-filen. Bruk: sh run.sh <arbeidsmappe med drake.fbx og parts.fbx>
# Trenger Python 3.13 med bpy 5.x, numpy, scipy, scikit-image, xatlas og Pillow. Ingen betalte kall.
set -e
here=$(cd "$(dirname "$0")" && pwd)
cd "$1"
python3 "$here/load3.py"
python3 "$here/seg.py" parts.fbx seg
for step in col3 prep vol; do python3 "$here/$step.py"; done
python3 "$here/light.py" 12200
python3 "$here/loose.py"
python3 "$here/build3.py" built3.npz 1024
python3 "$here/export3.py" built3.npz out

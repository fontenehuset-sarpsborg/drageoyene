"""python limbs_sheet.py legs|fold out.png"""
import json
import sys

import numpy as np

import sheet as S
from partlab import forms as F, limbs as L
import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
kind, png = sys.argv[1:3]
if kind == "legs":
    info = {}
    for i, (k, c) in enumerate(zip(L.LIMBS, ("#d8452f", "#4f9a52", "#4a62b8"))):
        skin, claws = L.leg(k); info[k] = dict(skin=len(skin["f"]), claws=len(claws["f"]), open=F.open_edges(skin) + F.open_edges(claws))
        for j, az in enumerate((-20, 70)):
            m = F.turn((0, 1, 0), az); at = ((i * 2 + j - 2.5) * 1.9, -1.1, 0)
            S.add(F.move(skin, m, at), S.rgb(c)); S.add(F.move(claws, m, at), S.rgb("#f6ead2"))
    S.shoot(png, 1800, 480, (0, 0, 0), 11.4, 0, 10, samples=24)
else:
    info = []
    for row, az in enumerate((0, 60)):
        for i, q in enumerate((0, .35, .7, 1)):
            skin, bones, ratio = L.folding(q); m = F.turn((0, 1, 0), az); at = ((i - 1.5) * 3.7 + 1.3 * (row == 0) + .5 * (row == 1), 1.0 - 3.3 * row, 0)
            S.add(F.move(skin, m, at), S.paint(skin["t"] * .6, ("#e4462b", "#ffa41e", "#ffdf57"))); S.add(F.move(bones, m, at), S.rgb("#a52c1c"))
            if not row:
                info.append(dict(fold=q, longest=round(float(ratio.max()), 3), shortest=round(float(ratio.min()), 3), over5=round(float(np.mean(np.abs(ratio - 1) > .05)), 3)))
    S.shoot(png, 1800, 840, (0, 0, 0), 15, 0, 6, samples=24)
print(json.dumps(info))

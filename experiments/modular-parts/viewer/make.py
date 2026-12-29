"""Build the one-file page: python viewer/make.py out/delverksted.html  Needs `npm ci` in ../../production (three and esbuild)."""
import base64
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from partlab import catalogue as C, forms as F, limbs as L  # noqa: E402

b64 = lambda a: base64.b64encode(a.tobytes()).decode()
S = 6000


def pack(p):
    # Points that are the same in every way are stored once.
    row = np.column_stack([np.round(p["v"] * S), np.round(p["n"] * 120), np.round(p["t"] * 250)]).astype(int)
    q, inv = np.unique(row, axis=0, return_inverse=True)
    return dict(v=b64(q[:, :3].astype("<i2")), n=b64(q[:, 3:6].astype("i1")), t=b64(q[:, 6].astype("u1")), f=b64(inv.reshape(-1)[p["f"].reshape(-1)].astype("<u2")), tri=len(p["f"]))


parts = {z: {k: pack(getattr(C, z)(k)[0]) for k in C.TYPES} for z in ("horn", "ridge", "wing", "tail")}
import bpy  # noqa: E402
bpy.ops.wm.read_factory_settings(use_empty=True)
legs = {k: [pack(x) for x in L.leg(k)] for k in L.LIMBS}
fold = [L.folding(q)[:2] for q in np.linspace(0, 1, 11)]
data = dict(scale=S, parts=parts, legs=legs, torso=pack(C.torso()), types={k: {x: v[x] for x in ("palette", "head", "back", "wing", "tail", "effect", "motion")} for k, v in C.SHAPES.items()},
            fold=[dict(v=[b64(np.round(p[i]["v"] * S).astype("<i2")) for p in fold], f=b64(fold[0][i]["f"].astype("<u2")), t=b64(np.round(fold[0][i]["t"] * 250).astype("u1"))) for i in (0, 1)])
(HERE / "data.json").write_text(json.dumps(data))
prod = HERE.parents[2] / "production/node_modules"
js = subprocess.run([prod / ".bin/esbuild", HERE / "main.js", "--bundle", "--minify", "--format=esm"], check=True, capture_output=True, text=True,
                    env={"NODE_PATH": str(prod), "PATH": "/usr/local/bin:/usr/bin:/bin"}).stdout
html = (HERE / "index.html").read_text().replace("/*BUNDLE*/", js.replace("</script", "<\\/script"))
Path(sys.argv[1]).write_text(html); print(sys.argv[1], len(html) // 1024, "KB")

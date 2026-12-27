"""Build the one-file page: python viewer/make.py out/hornverksted.html
Needs `npm ci` in ../../production first (three and esbuild come from there; nothing new is installed)."""
import base64
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from hornlab import glb  # noqa: E402
from hornlab.coats import NAMES, paint  # noqa: E402
from hornlab.mount import HEADS  # noqa: E402

b64 = lambda b: base64.b64encode(b).decode()
g = glb.read(HERE.parent / "testdata/head.glb")
head = []
for m in np.unique(g["mesh"]):
    used, inv = np.unique(g["f"][g["mesh"] == m], return_inverse=True)
    head.append(dict(v=b64((g["v"][used] * 16000).round().astype("<i2").tobytes()), f=b64(inv.astype("<u2").tobytes()), color="#7f8fa8" if m == 0 else "#1c2230"))
data = dict(recipes=json.loads((HERE.parent / "recipes/horns.json").read_text()), head=head,
            socket={k: HEADS["clay"][k] for k in ("position", "out")},
            coats={n: "data:image/png;base64," + b64(glb.png(paint(n))) for n in NAMES})
(HERE / "data.json").write_text(json.dumps(data))
prod = HERE.parents[2] / "production/node_modules"
js = subprocess.run([prod / ".bin/esbuild", HERE / "main.js", "--bundle", "--minify", "--format=esm"], check=True, capture_output=True,
                    text=True, env={"NODE_PATH": str(prod), "PATH": "/usr/local/bin:/usr/bin:/bin"}).stdout
html = (HERE / "index.html").read_text().replace("/*BUNDLE*/", js.replace("</script", "<\\/script"))
Path(sys.argv[1]).write_text(html)
print(sys.argv[1], len(html) // 1024, "KB")

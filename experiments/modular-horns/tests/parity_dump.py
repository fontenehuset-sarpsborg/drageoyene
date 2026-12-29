"""Known shapes for parity.mjs: every horn, with a ring, at two levels of detail, and every young horn."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from hornlab.core import build, for_age  # noqa: E402

out = []
for r in json.loads((ROOT / "recipes/horns.json").read_text()):
    full = {**r, "rings": [dict(at=.3)]}
    for detail, recipe in (("game", full), ("far", full), ("game", {**for_age(r, "young"), "id": r["id"] + "-young"})):
        b = build(recipe, detail)
        out.append(dict(recipe=recipe, detail=detail, parts=[dict(v=p["v"].tolist(), f=len(p["f"])) for p in b["parts"]]))
Path(sys.argv[1]).write_text(json.dumps(out))

"""python -m unittest discover tests   (from the experiment folder, numpy only)"""
import json
import sys
import tempfile
import unittest
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from hornlab import glb, hybrid  # noqa: E402
from hornlab.core import AGES, DETAIL, build, complete, edges_open, for_age  # noqa: E402
from hornlab.layout import arrange, visible  # noqa: E402

RECIPES = json.loads((ROOT / "recipes/horns.json").read_text())
BY = {r["id"]: r for r in RECIPES}


def volume(p):
    a, b, c = (p["v"][p["f"][:, k]] for k in range(3))
    return float(np.sum(np.cross(a, b) * c) / 6)


class Generator(unittest.TestCase):
    def test_every_horn_is_closed_and_faces_outwards(self):
        for r in RECIPES:
            for d in DETAIL:
                for mirror in (False, True):
                    b = build({**r, "rings": [dict(at=.3)]}, d, mirror)
                    self.assertEqual(b["report"]["skipped"], [], r["id"])
                    if not r.get("facets"):  # side crystals are meant to grow out of the main one
                        self.assertGreater(b["report"]["gap"], 0, r["id"])
                    for p in b["parts"]:
                        self.assertEqual(edges_open(p), 0, (r["id"], d, p["name"]))
                        self.assertGreater(volume(p), 0, (r["id"], d, p["name"]))
                        self.assertTrue(np.isfinite(p["v"]).all() and np.isfinite(p["n"]).all())
                        n = np.cross(p["v"][p["f"][:, 1]] - p["v"][p["f"][:, 0]], p["v"][p["f"][:, 2]] - p["v"][p["f"][:, 0]])
                        agree = np.sum(n * p["n"][p["f"]].mean(1), 1) > -1e-9
                        self.assertGreater(agree.mean(), .98, (r["id"], d, p["name"]))

    def test_left_is_the_mirror_of_right(self):
        a, b = build(BY["ram-coil"]), build(BY["ram-coil"], mirror=True)
        np.testing.assert_allclose(a["parts"][0]["v"] * [1, 1, -1], b["parts"][0]["v"])

    def test_every_age_can_be_built(self):
        for r in RECIPES:
            size = [build(for_age(r, a))["report"]["size"] for a in AGES]
            self.assertLess(max(size[0]), max(size[2]))

    def test_bad_values_are_refused(self):
        for bad in (dict(length=0), dict(length=float("nan")), dict(turns=99), dict(radius="x"), dict(typo=1),
                    dict(branches=[dict(at=2)]), dict(rings=[dict(wide=1)])):
            with self.assertRaises(ValueError, msg=str(bad)):
                complete(bad)

    def test_rings_keep_clear_of_forks(self):
        b = build({**BY["storm-fork"], "rings": [dict(at=.38)]})
        ring = b["report"]["rings"][0]
        self.assertTrue(ring["note"])

    def test_longer_horn_really_is_longer(self):
        got = [build({**BY["ember-arc"], "length": x})["tube"] for x in (1, 2)]
        path = [np.linalg.norm(np.diff(t.c, axis=0), axis=1).sum() for t in got]
        np.testing.assert_allclose(path, [1, 2], rtol=1e-3)


class Files(unittest.TestCase):
    def test_round_trip(self):
        with tempfile.TemporaryDirectory() as d:
            b = build(BY["storm-fork"])
            glb.write(f"{d}/a.glb", [dict(name="a", built=b, translation=[1, 2, 3])])
            g = glb.read(f"{d}/a.glb")
            np.testing.assert_allclose(g["v"], b["parts"][0]["v"] + [1, 2, 3], atol=1e-5)

    def test_garbage_is_refused(self):
        with tempfile.NamedTemporaryFile() as f:
            f.write(b"not a model at all, sorry"); f.flush()
            with self.assertRaises(ValueError):
                glb.read(f.name)


class Hybrid(unittest.TestCase):
    def loose(self, ids):
        items = arrange([BY[i] for i in ids], "diagonal", "show")
        v = [p["v"] + it["translation"] for it in items for p in it["built"]["parts"]]
        f, n = [], 0
        for it in items:
            for p in it["built"]["parts"]:
                f.append(p["f"] + n); n += len(p["v"])
        return np.concatenate(v), np.concatenate(f)

    def test_separates_and_edits(self):
        pieces, rep = hybrid.separate(*self.loose(["ember-arc", "ram-coil", "night-sickle", "tide-drill"]), 4)
        self.assertEqual(rep["horns"], 4)
        for p in pieces:
            info = hybrid.analyse(p)
            self.assertTrue(info["flat_root"])
            np.testing.assert_allclose(hybrid.reshape(p, info, {})["v"], p["v"], atol=1e-4)
            long = hybrid.analyse(dict(v=hybrid.reshape(p, info, dict(length=1.3))["v"], f=p["f"]))
            self.assertAlmostEqual(long["main"]["length"] / info["main"]["length"], 1.3, delta=.05)

    def test_open_underside_is_closed_and_found(self):
        b = build(BY["ember-arc"], "show")
        p = b["parts"][0]
        low = p["v"][:, 1].min()
        keep = ~(p["v"][p["f"]][:, :, 1] < low + 1e-6).all(1)
        pieces, _ = hybrid.separate(p["v"], p["f"][keep])
        self.assertEqual(pieces[0]["holes"], 1)
        info = hybrid.analyse(pieces[0])
        self.assertLess(abs(info["root"][1] - low), .02)
        self.assertEqual(info["branches"], [])

    def test_texture_survives(self):
        import lab
        with tempfile.TemporaryDirectory() as d:
            glb.write(f"{d}/a.glb", [dict(name="a", built=build(BY["night-sickle"], "show"))])
            pieces, _, g = lab.horns_in(f"{d}/a.glb")
            part = lab.textured(g, pieces[0], pieces[0]["v"])
            self.assertIsInstance(part["coat"], bytes)
            self.assertGreater(np.ptp(part["uv"], 0).min(), .9)
            glb.write(f"{d}/b.glb", [dict(name="b", built=dict(parts=[part]))])
            self.assertEqual(glb.read(f"{d}/b.glb")["picture"](0), part["coat"])

    def test_folding_is_reported(self):
        self.assertGreater(build(dict(length=.6, radius=.5, bend=250))["report"]["fold"], 1)
        self.assertLess(max(build(r)["report"]["fold"] for r in RECIPES), 1)

    def test_small_adults_have_children(self):
        for r in (dict(length=.2), dict(radius=.035), dict(branches=[dict(length=.06)])):
            for a in AGES:
                build(for_age(r, a))

    def test_fused_horns_are_reported(self):
        v, f = self.loose(["ember-arc", "night-sickle", "ram-coil", "tide-drill"])
        a, b = f[0, 0], f[-1, 0]
        pieces, rep = hybrid.separate(v, np.concatenate([f, [[a, b, f[-1, 1]]]]), 4)
        self.assertEqual(rep["horns"], 3)
        self.assertTrue(rep["notes"])


class Sheets(unittest.TestCase):
    def test_diagonal_hides_nothing_and_grid_does(self):
        rs = [BY[i] for i in ("ember-arc", "night-sickle", "ram-coil", "storm-fork")]
        self.assertEqual(visible(arrange(rs, "diagonal", "far"), 256)["clean"], 4)
        self.assertLess(visible(arrange(rs, "grid", "far"), 256)["clean"], 4)


if __name__ == "__main__":
    unittest.main()

"""python -m unittest tests.test_parts   Every form can be made, is closed and light. The wing folds without tearing."""
import unittest

import numpy as np

from partlab import catalogue as C, forms as F, limbs as L


class Parts(unittest.TestCase):
    def test_all_forms(self):
        for zone in ("horn", "ridge", "wing", "tail"):
            for kind in C.TYPES:
                with self.subTest(zone=zone, kind=kind):
                    p, _ = getattr(C, zone)(kind)
                    self.assertTrue(np.isfinite(p["v"]).all() and np.isfinite(p["n"]).all())
                    self.assertEqual(F.open_edges(p), 0)
                    self.assertLess(len(p["f"]), 3000)
                    self.assertTrue(0 <= p["t"].min() and p["t"].max() <= 1)

    def test_fold(self):
        for q in np.linspace(0, 1, 6):
            skin, bones, ratio = L.folding(q)
            self.assertLess(ratio.max(), 1.5); self.assertGreater(ratio.min(), .85)

    def test_leg(self):
        for kind in L.LIMBS:
            skin, claws = L.leg(kind)
            self.assertEqual(F.open_edges(skin) + F.open_edges(claws), 0)


if __name__ == "__main__":
    unittest.main()

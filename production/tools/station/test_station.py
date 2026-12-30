"""Run with python -m unittest discover in this directory. No GPU required."""
import tempfile
import unittest
from pathlib import Path

from worker import Queue


class StationTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.home = Path(folder.name)
        self.q = Queue(self.home)

    def test_priority_deduplication_and_single_claim(self):
        low = self.q.add('horn', 'baby', priority=2)
        high = self.q.add('wing', 'adult', priority=10)
        self.assertEqual(low, self.q.add('horn', 'baby', priority=2))
        self.assertEqual(high, self.q.claim()['id'])
        self.assertEqual(low, self.q.claim()['id'])
        self.assertIsNone(self.q.claim())

    def test_exclusive_runner_and_interruption(self):
        self.q.add('wing', 'baby')
        with self.q.lock():
            self.q.claim()
            with self.assertRaises(RuntimeError):
                with Queue(self.home).lock():
                    self.fail('second runner')
        with self.q.lock():
            self.q.recover()
            self.assertEqual(self.q.claim()['attempts'], 2)

    def test_park_after_three_and_continue(self):
        self.q.add('wing', 'young')
        for count in (1, 2, 3):
            row = self.q.claim()
            self.assertEqual(row['attempts'], count)
            self.q.fail(row, 'simulated failure')
        self.q.add('horn', 'adult')
        self.assertEqual(self.q.claim()['kind'], 'horn')
        self.assertIsNone(self.q.claim())
        self.assertIn('parked', [row['state'] for row in self.q.rows()])

    def test_reject_unknown_input(self):
        for kind, age in [('script.py', 'baby'), ('horn', '../adult'), ('inspect', 'adult')]:
            with self.assertRaises(ValueError):
                self.q.add(kind, age)

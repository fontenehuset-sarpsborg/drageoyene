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

    def test_first_start_does_not_loop_or_erase_failures(self):
        from worker import pilot
        pilot(self.q, 384)
        for _ in range(18):
            self.q.fail(self.q.claim(), 'synthetic failure')
        pilot(self.q, 384)
        self.assertIsNone(self.q.claim())
        self.assertEqual(len(self.q.rows()), 6)

    def test_check_glb_rejects_external_buffers(self):
        import json
        import struct
        from worker import validate_glb
        payload = json.dumps({'meshes':[{}], 'buffers':[{'uri':'elsewhere.bin'}]}).encode()
        glb = struct.pack('<4sIII4s', b'glTF', 2, len(payload)+20, len(payload), b'JSON') + payload
        with self.assertRaises(ValueError):
            validate_glb(glb)

    def test_gallery_keeps_local_links(self):
        from gallery import write_gallery
        uid = self.q.add('horn', 'young')
        with self.q.lock():
            self.assertTrue(self.q.public_status()['active'])
            write_gallery(self.home, self.q.public_status())
            page = (self.home/'index.html').read_text(encoding='utf8')
            self.assertIn(uid[:7], page)
            self.assertIn('refresh', page)
            self.assertNotIn('https://', page)
        self.assertFalse(self.q.public_status()['active'])

    def test_existing_project_config_is_preserved(self):
        import tomllib
        from worker import project_config
        root = self.home/'test æ'
        root.mkdir()
        (root/'assets.json').write_text('{}')
        project_config(root)
        target = root/'.codex/config.toml'
        self.assertEqual(tomllib.loads(target.read_text(encoding='utf8'))['mcp_servers']['dragon_isles']['args'],
                         ['-I', str(root/'bridge.py')])
        target.write_text('# existing')
        project_config(root)
        self.assertEqual(target.read_text(), '# existing')

    def test_private_control_images_are_not_exposed(self):
        uid = self.q._insert('inspect', 'baby', 'f'*64, 10, 384)
        with self.q.db() as db:
            db.execute("UPDATE jobs SET state='done'")
        with self.assertRaises(ValueError):
            self.q.preview(uid, 'hero')
        self.assertNotIn('f'*64, str(self.q.public_status()))

    def test_no_completion_on_timeout_or_missing_output(self):
        import subprocess
        from unittest.mock import patch
        self.q.add('wing', 'adult')
        with patch('worker.subprocess.run', side_effect=subprocess.TimeoutExpired(['blender'], 1)):
            self.assertFalse(self.q.execute(self.q.claim(), 'blender', 'auto', 2))
        with patch('worker.subprocess.run'):
            self.assertFalse(self.q.execute(self.q.claim(), 'blender', 'auto', 2))
        self.assertEqual(self.q.rows()[0]['state'], 'queued')
        self.assertFalse(list(self.q.out.iterdir()))
        self.assertEqual(len(list((self.home/'attempts').glob('*/*/job.json'))), 2)

    def test_restart_does_not_block_queue_on_bad_delivery(self):
        uid = self.q.add('wing', 'baby')
        self.q.claim()
        (self.q.out/uid).mkdir()
        (self.q.out/uid/'report.json').write_text('{')
        self.q.add('horn', 'young')
        with self.q.lock():
            self.q.recover()
            self.assertEqual(self.q.claim()['kind'], 'horn')
            self.assertIn('parked', [r['state'] for r in self.q.rows()])
            self.assertEqual((self.q.out/uid/'report.json').read_text(), '{')

    def test_configuration_conflict_does_not_block_worker(self):
        from worker import project_config
        (self.home/'assets.json').write_text('{}')
        (self.home/'.codex').write_text('keep')
        self.assertIn('Codex', project_config(self.home))
        self.assertEqual((self.home/'.codex').read_text(), 'keep')

    def test_parked_job_not_lost_in_history(self):
        self.q.add('horn','young')
        for _ in range(3):
            self.q.fail(self.q.claim(), 'test')
        for _ in range(101):
            self.q.add('wing','adult')
            self.q.claim()
        self.assertTrue(self.q.has_parked())

    def test_incomplete_metrics_cannot_stop_a_restart(self):
        import json
        from worker import check_result
        uid = self.q.add('wing', 'adult')
        job = self.q.claim()
        folder = self.q.out / uid
        folder.mkdir()
        report = dict(job, triangles=20, render={'backend':'CPU'}, images={})
        report.pop('elapsed')
        (folder/'report.json').write_text(json.dumps(report))
        with self.assertRaises(ValueError):
            check_result(folder, job)
        self.q.recover()
        self.assertTrue(self.q.has_parked())

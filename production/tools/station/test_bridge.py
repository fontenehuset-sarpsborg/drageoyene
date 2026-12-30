"""Exercise the complete MCP byte stream with an isolated queue."""
import base64
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import Mock

from bridge import serve

JOB = 'a' * 32
PIXEL = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='


def rpc(method, params=None, request_id=1):
    message = dict(jsonrpc='2.0', method=method, params=params or {})
    if request_id is not None:
        message['id'] = request_id
    return json.dumps(message).encode() + b'\n'


HELLO = rpc('initialize', {'protocolVersion': '2025-06-18', 'capabilities': {},
                           'clientInfo': {'name': 'test', 'version': '1'}})
READY = rpc('notifications/initialized', request_id=None)


def call(name, **kw):
    return rpc('tools/call', {'name': name, 'arguments': kw})


class BridgeTests(unittest.TestCase):
    def setUp(self):
        self.queue = Mock(spec=['public_status', 'preview', 'add'])
        self.queue.add.return_value = JOB
        self.queue.public_status.return_value = {'jobs': []}
        self.queue.preview.return_value = base64.b64decode(PIXEL)

    def exchange(self, *messages):
        out = io.BytesIO()
        serve(self.queue, io.BytesIO(b''.join(messages)), out)
        return [json.loads(line) for line in out.getvalue().splitlines()]

    def test_protocol(self):
        init, ping, tools, add, status, image = self.exchange(
            HELLO, READY, rpc('ping', request_id='x'), rpc('tools/list'),
            call('queue_study', kind='horn', age='baby'), call('status'),
            call('preview', id=JOB, view='hero'))
        self.assertEqual(init['result']['protocolVersion'], '2025-06-18')
        self.assertEqual((ping['id'], ping['result']), ('x', {}))
        self.assertEqual([t['name'] for t in tools['result']['tools']],
                         ['status', 'queue_study', 'preview'])
        self.queue.add.assert_called_once_with('horn', 'baby')
        self.queue.preview.assert_called_once_with(JOB, 'hero')
        self.assertIn(JOB, add['result']['content'][0]['text'])
        self.assertEqual(json.loads(status['result']['content'][0]['text']), {'jobs': []})
        self.assertEqual(image['result']['content'],
                         [dict(type='image', data=PIXEL, mimeType='image/png')])

    def test_rejects_invalid_calls_and_notifications_without_side_effects(self):
        job = dict(kind='wing', age='adult')
        responses = self.exchange(
            call('queue_study', **job), HELLO, call('queue_study', **job), READY,
            rpc('tools/call', {'name': 'queue_study', 'arguments': job}, None),
            call('queue_study', **job, command='x'), call('queue_study', age='adult'),
            call('queue_study', kind='wing', age='../../'), call('status', path='x'),
            call('preview', id=JOB, view='../'), call('preview', id='../', view='side'),
            call('preview', id=JOB, view=[]), call('exec', script='x'))
        self.assertEqual(len(responses), 11)
        self.assertTrue(all('error' in r for i, r in enumerate(responses) if i != 1))
        self.assertEqual(self.queue.mock_calls, [])

    def test_robust_stream_and_private_errors(self):
        self.queue.preview.side_effect = OSError('private/path')
        messages = self.exchange(HELLO, READY, b'\xff\n', b'{\n', b'[' * 2000 + b'\n',
                                 b'!' * 100000 + b'\n', call('preview', id=JOB, view='front'),
                                 rpc('ping'))
        self.assertEqual(len(messages), 7)
        self.assertTrue(messages[-2]['result']['isError'])
        self.assertNotIn('private/path', str(messages))
        self.assertEqual(messages[-1]['result'], {})

    def test_unambiguous_requests_only(self):
        job = call('queue_study', kind='wing', age='young')
        self.exchange(HELLO, READY,
                      job.replace(b'"wing"', b'"wing", "kind": "horn"'),
                      job.replace(b'"id": 1', b'"id": false'),
                      job.replace(b'"name":', b'"extra": NaN, "name":'),
                      job.replace(b'"name":', b'"script": "x", "name":'))
        self.assertEqual(self.queue.mock_calls, [])

    def test_preview_size_and_header(self):
        request = call('preview', id=JOB, view='side')
        self.queue.preview.side_effect = [b'no PNG', self.queue.preview.return_value * 64000]
        replies = self.exchange(HELLO, READY, request, request)
        self.assertTrue(all(r['result']['isError'] for r in replies[1:]))

    def test_local_queue(self):
        from worker import Queue
        with tempfile.TemporaryDirectory() as folder:
            self.queue = Queue(Path(folder))
            _, added, status = self.exchange(
                HELLO, READY, call('queue_study', kind='wing', age='young'), call('status'))
            job = json.loads(added['result']['content'][0]['text'])['id']
            self.assertRegex(job, r'^[0-9a-f]{32}$')
            self.assertIn(job, status['result']['content'][0]['text'])
            self.assertNotIn(folder, str(status))
            _, preview = self.exchange(HELLO, READY, call('preview', id=job, view='hero'))
            self.assertTrue(preview['result']['isError'])
            self.assertEqual(self.queue.claim()['id'], job)

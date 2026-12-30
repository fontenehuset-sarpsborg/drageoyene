"""Local MCP stdio interface. The Blender runner is a separate process.

Protocol: https://modelcontextprotocol.io/specification/2025-11-25
Only queue operations are exposed. No network, commands or path inputs.
"""
import base64
import json
from pathlib import Path
import re
import sys

MAX_LINE = 65536
MAX_PNG = 4 * 1024 * 1024
VERSIONS = ('2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05')


def tool(name, description, **properties):
    return dict(name=name, description=description,
                inputSchema=dict(type='object', properties=properties, required=list(properties),
                                 additionalProperties=False),
                annotations=dict(readOnlyHint=name != 'queue_study', destructiveHint=False,
                                 openWorldHint=False))


TOOLS = [
    tool('status', 'List local Blender queue states. No logs or paths.'),
    tool('queue_study', 'Queue an isolated part study. A separately running worker processes it.',
         kind=dict(type='string', enum=['horn', 'wing']),
         age=dict(type='string', enum=['baby', 'young', 'adult'])),
    tool('preview', 'Read a finished study image by job ID and camera.',
         id=dict(type='string', pattern='^[0-9a-f]{32}$'),
         view=dict(type='string', enum=['hero', 'front', 'side'])),
]


def valid_args(name, args):
    schema = next((t['inputSchema'] for t in TOOLS if t['name'] == name), None)
    if not schema or not isinstance(args, dict) or args.keys() != schema['properties'].keys():
        return False
    for key, spec in schema['properties'].items():
        value = args[key]
        if not isinstance(value, str):
            return False
        if 'enum' in spec and value not in spec['enum']:
            return False
        if 'pattern' in spec and not re.fullmatch(spec['pattern'], value):
            return False
    return True


def run_tool(queue, name, args):
    try:
        if name == 'preview':
            image = queue.preview(args['id'], args['view'])
            if len(image) > MAX_PNG or not image.startswith(b'\x89PNG\r\n\x1a\n'):
                raise ValueError('Invalid preview')
            return dict(content=[dict(type='image', mimeType='image/png',
                                      data=base64.b64encode(image).decode('ascii'))])
        if name == 'status':
            value = queue.public_status()
        elif name == 'queue_study':
            value = {'id': queue.add(args['kind'], args['age'])}
        else:
            raise ValueError('Unexpected tool')
        return dict(content=[dict(type='text', text=json.dumps(value, allow_nan=False))])
    except Exception:
        # Never return local paths, DB exceptions, logs or environment details.
        reason = ('Preview unavailable. Check status and wait for a completed study.'
                  if name == 'preview' else 'Queue unavailable. Check the local worker.')
        return dict(isError=True, content=[dict(type='text', text=reason)])


def error(code, message, rid=None):
    return dict(jsonrpc='2.0', id=rid, error=dict(code=code, message=message))


class Session:
    def __init__(self, queue):
        self.queue = queue
        self.phase = 'new'

    def request(self, msg):
        if (not isinstance(msg, dict) or msg.get('jsonrpc') != '2.0'
                or not isinstance(msg.get('method'), str)):
            return error(-32600, 'Invalid request')
        method = msg['method']
        params = msg.get('params', {})
        if 'id' not in msg:
            if method == 'notifications/initialized' and self.phase == 'starting':
                self.phase = 'ready'
            return None  # Notifications must never execute a tool.
        rid = msg['id']
        if type(rid) not in (int, str):
            return error(-32600, 'Invalid ID')
        if not isinstance(params, dict):
            return error(-32602, 'Invalid params', rid)
        if method == 'ping':
            result = {}
        elif method == 'initialize' and self.phase == 'new':
            version = params.get('protocolVersion')
            client = params.get('clientInfo')
            if (not isinstance(version, str) or not isinstance(params.get('capabilities'), dict)
                    or not isinstance(client, dict) or not isinstance(client.get('name'), str)
                    or not isinstance(client.get('version'), str)):
                return error(-32602, 'Invalid initialization', rid)
            result = dict(protocolVersion=version if version in VERSIONS else VERSIONS[0],
                          capabilities={'tools': {'listChanged': False}},
                          serverInfo={'name': 'dragon-isles-station', 'version': '0.2.0'})
            self.phase = 'starting'
        elif self.phase != 'ready':
            return error(-32002, 'Initialize first', rid)
        elif method == 'tools/list':
            result = {'tools': TOOLS}
        elif method == 'tools/call':
            name, args = params.get('name'), params.get('arguments', {})
            if params.keys() - {'name', 'arguments', '_meta'} or not valid_args(name, args):
                return error(-32602, 'Unknown tool or invalid arguments', rid)
            result = run_tool(self.queue, name, args)
        else:
            return error(-32601, 'Method not found', rid)
        return dict(jsonrpc='2.0', id=rid, result=result)


def unique_fields(pairs):
    fields = dict(pairs)
    if len(fields) != len(pairs):
        raise ValueError('Duplicate JSON key')
    return fields


def serve(queue, source, sink):
    session = Session(queue)
    while line := source.readline(MAX_LINE + 1):
        if len(line) > MAX_LINE:
            while line and not line.endswith(b'\n'):
                line = source.readline(MAX_LINE + 1)
            response = error(-32600, 'Request too large')
        else:
            try:
                message = json.loads(line.decode('utf-8'), object_pairs_hook=unique_fields,
                                     parse_constant=int)  # Reject NaN and Infinity.
                response = session.request(message)
            except (ValueError, RecursionError):
                response = error(-32700, 'Parse error')
        if response is not None:
            sink.write(json.dumps(response, separators=(',', ':')).encode('utf-8') + b'\n')
            sink.flush()


if __name__ == '__main__':
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import worker
    serve(worker.Queue(worker.default_home()), sys.stdin.buffer, sys.stdout.buffer)

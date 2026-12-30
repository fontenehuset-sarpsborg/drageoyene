"""Local, single-runner Blender queue. Requires Python 3.11+ and Blender."""
import argparse
from contextlib import closing, contextmanager
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import struct
import subprocess
import sys
import time
import uuid

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
AGES = ('baby', 'young', 'adult')
STUDIES = ('wing', 'horn')
VIEWS = ('hero', 'front', 'side')
LIMIT = 3


def default_home():
    base = Path(os.environ['LOCALAPPDATA']) if os.name == 'nt' else Path.home() / '.local/share'
    return base / 'DragonIsles' / 'BlenderStation-v02'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def blender_path(explicit=None):
    if explicit or os.environ.get('BLENDER_EXE'):
        path = Path(explicit or os.environ['BLENDER_EXE'])
        if path.is_absolute() and path.is_file():
            return str(path)
        raise ValueError('BLENDER_EXE må vise til hele filnavnet for Blender.')
    if os.name == 'nt':
        base = Path(os.environ.get('ProgramFiles', r'C:\Program Files')) / 'Blender Foundation'
        found = list(base.glob('Blender */blender.exe'))
        if found:
            return str(max(found, key=lambda p: tuple(map(int, re.findall(r'\d+', p.parent.name)))))
    path = shutil.which('blender')
    if not path:
        raise ValueError('Finner ikke Blender. Angi BLENDER_EXE eller bruk --blender.')
    return path


@contextmanager
def exclusive(file):
    """An OS lock releases even after a crash. One local work folder per PC."""
    with file.open('a+b') as handle:
        if os.name == 'nt':
            import msvcrt
            if not handle.tell():
                handle.write(b'0')
                handle.flush()
            handle.seek(0)
            take = lambda: msvcrt.locking(handle.fileno(), msvcrt.LK_NBLCK, 1)
        else:
            import fcntl
            take = lambda: fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
        try:
            take()
        except OSError as exc:
            raise RuntimeError('En annen jobb eller kø kjører allerede.') from exc
        yield


def validate_glb(data):
    if len(data) < 20 or len(data) > 64 * 1024**2:
        raise ValueError('Ugyldig GLB-størrelse')
    magic, version, size, length, chunk = struct.unpack_from('<4sIII4s', data)
    if (magic, version, size, chunk) != (b'glTF', 2, len(data), b'JSON') or length > size-20:
        raise ValueError('Ugyldig GLB-hode')
    document = json.loads(data[20:20+length])
    if not document.get('meshes') or any('uri' in entry for key in ('buffers', 'images')
                                         for entry in document.get(key, [])):
        raise ValueError('Krever en selvstendig GLB med geometri uten eksterne filer')
    return document


def registered_input(cache, key):
    registry = HERE / 'assets.json'
    if not registry.is_file():
        registry = HERE.parents[1] / 'data/assets.json'
    models = json.loads(registry.read_text(encoding='utf8'))['assets']
    item, = [m for m in models if f"{m['id']}@{m['version']}" == key]
    sha = item['file']['sha256']
    if not re.fullmatch('[a-f0-9]{64}', sha):
        raise ValueError('Ugyldig filavtrykk')
    path = cache.resolve() / (sha + '.glb')
    if path.is_symlink() or path.stat().st_size != item['file']['bytes'] or path.stat().st_size > 64*1024**2:
        raise ValueError('Sjekk den lokale kopien')
    data = path.read_bytes()
    if digest(data) != sha:
        raise ValueError('Filavtrykket stemmer ikke')
    validate_glb(data)
    return item, data


def check_result(folder, job):
    report = json.loads((folder / 'report.json').read_text(encoding='utf8'))
    if any(report[key] != job[key] for key in ('id', 'kind', 'age', 'size', 'source')):
        raise ValueError('Rapport og jobb stemmer ikke')
    if (type(report.get('elapsed')) not in (float, int) or not 0 <= report['elapsed'] <= 86400
            or type(report.get('triangles')) is not int or not 0 < report['triangles'] < 2**63
            or not isinstance(report.get('render'), dict)
            or report['render'].get('backend') not in ('CPU','OPTIX','CUDA','HIP','METAL','ONEAPI')):
        raise ValueError('Mangler geometri eller måling')
    for view in VIEWS:
        data = (folder / (view + '.png')).read_bytes()
        if data[:8] != b'\x89PNG\r\n\x1a\n' or struct.unpack_from('>II', data, 16) != (job['size'],)*2:
            raise ValueError('Bilde mangler eller har feil størrelse')
        if digest(data) != report['images'][view]:
            raise ValueError('Bilde og rapport stemmer ikke')
    if job['kind'] in STUDIES:
        data = (folder / 'study.glb').read_bytes()
        validate_glb(data)
        if digest(data) != report['glb'] or not (folder / 'model.blend').stat().st_size:
            raise ValueError('Mangler eksport eller Blender-fil')
    return report


class Queue:
    def __init__(self, home):
        self.home = home.resolve()
        if any((p / '.git').exists() for p in (self.home, *self.home.parents)):
            raise ValueError('Bruk en privat jobbmappe utenfor Git.')
        self.home.mkdir(exist_ok=True, parents=True, mode=0o700)
        self.out = self.home / 'outputs'
        self.out.mkdir(exist_ok=True)
        with self.db() as db:
            db.execute("""CREATE TABLE IF NOT EXISTS jobs(
                id TEXT PRIMARY KEY, kind TEXT, age TEXT, source TEXT, priority INTEGER,
                state TEXT DEFAULT 'queued', attempts INTEGER DEFAULT 0, size INTEGER,
                message TEXT DEFAULT '', elapsed REAL DEFAULT 0, backend TEXT DEFAULT '',
                triangles INTEGER DEFAULT 0, created REAL, updated REAL)""")

    @contextmanager
    def db(self):
        import sqlite3
        with closing(sqlite3.connect(self.home/'queue.sqlite3', timeout=12)) as db, db:
            db.row_factory = sqlite3.Row
            yield db

    def lock(self):
        return exclusive(self.home/'worker.lock')

    def add(self, kind, age, priority=10, size=384):
        if kind not in STUDIES:
            raise ValueError('Ukjent form')
        return self._insert(kind, age, '', priority, size)

    def inspect(self, cache, key, priority=15, size=384):
        item, data = registered_input(cache, key)
        sha = digest(data)
        source = self.home / (sha + '.glb')
        if not source.exists():
            temp = self.home / (uuid.uuid4().hex + '.tmp')
            temp.write_bytes(data)
            temp.replace(source)
        if digest(source.read_bytes()) != sha:
            raise ValueError('Skadet lokal arbeidskopi')
        return self._insert('inspect', item['stage'], sha, priority, size)

    def _insert(self, kind, age, source, priority, size):
        if age not in AGES or size not in (192, 384, 768) or not 0 <= priority <= 100:
            raise ValueError('Ukjent alder, oppløsning eller prioritet')
        with self.db() as db:
            db.execute('BEGIN IMMEDIATE')
            row = db.execute("""SELECT id FROM jobs WHERE kind=? AND age=? AND source=?
                AND size=? AND state IN ('queued','running')""", (kind, age, source, size)).fetchone()
            if row:
                return row['id']
            uid = uuid.uuid4().hex
            db.execute("""INSERT INTO jobs(id,kind,age,source,priority,size,created,updated)
                VALUES(?,?,?,?,?,?,?,?)""", (uid, kind, age, source, priority, size, time.time(), time.time()))
            return uid

    def rows(self):
        with self.db() as db:
            return [dict(r) for r in db.execute('SELECT * FROM jobs ORDER BY created DESC LIMIT 100')]

    def has_parked(self):
        with self.db() as db:
            return db.execute("SELECT 1 FROM jobs WHERE state='parked' LIMIT 1").fetchone() is not None

    def public_status(self):
        try:
            with self.lock():
                active = False
        except RuntimeError:
            active = True
        keys = ('id', 'kind', 'age', 'state', 'attempts', 'size', 'backend', 'elapsed', 'triangles')
        return {'active': active, 'jobs': [{k:r[k] for k in keys} for r in self.rows()]}

    def preview(self, job_id, view):
        if view not in VIEWS or not re.fullmatch('[a-f0-9]{32}', job_id):
            raise ValueError('Ukjent bilde')
        with self.db() as db:
            job = db.execute("SELECT * FROM jobs WHERE id=? AND state='done' AND kind IN ('wing','horn')", (job_id,)).fetchone()
        if not job:
            raise ValueError('Ingen ferdig jobb')
        folder = self.out / job_id
        path = folder / (view+'.png')
        if path.resolve() != path or path.stat().st_size > 4*1024**2:
            raise ValueError('Ugyldig bildefil')
        report = check_result(folder, job)
        data = path.read_bytes()
        if digest(data) != report['images'][view]:
            raise ValueError('Bildet ble endret')
        return data

    def claim(self):
        with self.db() as db:
            db.execute('BEGIN IMMEDIATE')
            row = db.execute("""SELECT * FROM jobs WHERE state='queued'
                ORDER BY attempts, priority DESC, created LIMIT 1""").fetchone()
            if row:
                db.execute("UPDATE jobs SET state='running', attempts=attempts+1, updated=? WHERE id=?",
                           (time.time(), row['id']))
                return dict(row, attempts=row['attempts']+1, state='running')

    def fail(self, row, reason):
        state = 'parked' if row['attempts'] >= LIMIT else 'queued'
        with self.db() as db:
            db.execute("UPDATE jobs SET state=?,message=?,updated=? WHERE id=?",
                       (state, reason, time.time(), row['id']))

    def complete(self, row, report):
        with self.db() as db:
            db.execute("""UPDATE jobs SET state='done',backend=?,triangles=?,elapsed=?,
                       message='',updated=? WHERE id=?""", (report['render']['backend'],
                       report['triangles'], report['elapsed'], time.time(), row['id']))

    def recover(self):
        with exclusive(self.home/'blender.lock'), self.db() as db:
            running = db.execute("SELECT * FROM jobs WHERE state='running'").fetchall()
        for row in running:
            with self.db() as db:
                if (self.out / row['id']).exists():
                    try:
                        report = check_result(self.out / row['id'], row)
                    except (OSError, ValueError, TypeError, KeyError, struct.error):
                        # Never replace a conflicting delivery or block unrelated work.
                        db.execute("UPDATE jobs SET state='parked',message='incomplete delivery' WHERE id=?",
                                   (row['id'],))
                    else:
                        self.complete(row, report)
                else:
                    self.fail(row, 'interrupted')

    def execute(self, job, blender, device, threads, timeout=900):
        try:
            if not re.fullmatch('[a-f0-9]{32}', job['id']):
                raise ValueError('Ugyldig jobb-ID')
            folder = self.home / 'attempts' / job['id'] / str(job['attempts'])
            folder.mkdir(exist_ok=False, parents=True)
            if shutil.disk_usage(folder).free < 512 * 1024**2:
                raise OSError('Under 512 MiB ledig plass')
            (folder / 'job.json').write_text(json.dumps(job), encoding='utf8')
            cmd = [blender, '--background', '--factory-startup', '--disable-autoexec',
                   '--threads', str(threads), '--python-exit-code', '11',
                   '--python', str(HERE/'render.py'), '--', str(folder), device]
            with (folder/'blender.log').open('xb') as log:
                subprocess.run(cmd, cwd=folder, stdin=subprocess.DEVNULL, stdout=log,
                               stderr=subprocess.STDOUT, check=True, timeout=timeout)
            report = check_result(folder, job)
            if (self.out / job['id']).exists():
                raise FileExistsError('Output conflict')
            folder.rename(self.out / job['id'])
        except (Exception, KeyboardInterrupt) as exc:
            self.fail(job, type(exc).__name__)
            if isinstance(exc, KeyboardInterrupt):
                raise
            print('Forsøk feilet.', type(exc).__name__, 'Se attempts.', flush=True)
            return False
        self.complete(job, report)
        print('Ferdig', report['render']['backend'], report['elapsed'], 's', flush=True)
        return True


def project_config(folder):
    try:
        return _project_config(folder)
    except (OSError, UnicodeError):
        return 'Kunne ikke klargjøre Codex. Blender-køen fortsetter.'


def _project_config(folder):
    """Scope optional Codex tools to the extracted kit, never to the user's profile."""
    if not (folder / 'assets.json').is_file() or any((p/'.git').exists() for p in (folder, *folder.parents)):
        return 'Ingen automatisk Codex-tilkobling i en arbeidskopi.'
    config = folder/'.codex'/'config.toml'
    command = json.dumps(sys.executable, ensure_ascii=False)
    args = json.dumps(['-I', str(folder/'bridge.py')], ensure_ascii=False)
    content = f'[mcp_servers.dragon_isles]\ncommand = {command}\nargs = {args}\n'
    if config.resolve() != config:
        return 'Codex-mappen er en lenke. Oppsettet er bevart.'
    config.parent.mkdir(exist_ok=True)
    try:
        with config.open('x', encoding='utf8') as file:
            file.write(content)
    except FileExistsError:
        if config.read_text(encoding='utf8') != content:
            return 'Eksisterende Codex-oppsett er bevart. Sjekk stiene før bruk.'
    return 'Codex er klargjort for denne mappen. Tilkobling må bekreftes i Codex.'


def pilot(q, size):
    """Resume instead of re-adding work (including parked items) on every Windows start."""
    with q.db() as db:
        previous = {(r['kind'], r['age']) for r in db.execute('SELECT kind,age FROM jobs WHERE size=?',(size,))}
    for kind in STUDIES:
        for age in reversed(AGES):
            if (kind, age) not in previous:
                q.add(kind, age, priority=5, size=size)


def work(q, args):
    from gallery import write_gallery
    blender = blender_path(args.blender)
    proc = subprocess.run([blender, '--version'], capture_output=True, check=True, timeout=60)
    version = proc.stdout.decode(errors='replace').splitlines()[0]
    if not version.startswith('Blender '):
        raise ValueError('Kontroller Blender-installasjonen.')
    print(version, '·', args.device, '·', args.threads, 'CPU-tråder', flush=True)

    def refresh(active):
        status = q.public_status()
        status['active'] = active
        try:
            write_gallery(q.home, status)
        except OSError:
            print('Kunne ikke oppdatere visningen. Køen fortsetter.')

    with q.lock():
        q.recover()
        if args.action == 'start':
            print(project_config(HERE), flush=True)
            pilot(q, args.size)
        print('Se lokal oversikt i', q.home / 'index.html')
        print('La vinduet stå åpent. Trykk Ctrl+C for å stoppe.', flush=True)
        refresh(True)
        if os.name == 'nt' and args.action == 'start':
            try:
                os.startfile(q.home / 'index.html')
            except OSError:
                print('Åpne index.html i en nettleser.')
        try:
            last = time.monotonic()
            while True:
                job = q.claim()
                if job:
                    print(job['kind'], job['age'], '·', job['id'][:7], '· forsøk', job['attempts'], flush=True)
                    refresh(True)
                    q.execute(job, blender, args.device, args.threads)
                    refresh(True)
                    last = time.monotonic()
                elif args.once:
                    return int(q.has_parked())
                else:
                    if time.monotonic() - last > 30:
                        refresh(True)
                        last = time.monotonic()
                    time.sleep(2)
        finally:
            refresh(False)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='action', required=True)
    def options(command):
        command.add_argument('--priority', type=int, default=10)
        command.add_argument('--size', type=int, choices=(192,384,768), default=384)
    for name in ('run', 'start'):
        run = commands.add_parser(name)
        run.add_argument('--blender')
        run.add_argument('--device', choices=('auto', 'cpu', 'gpu'), default='auto')
        run.add_argument('--threads', type=int, default=min(64, max(1, (os.cpu_count() or 4)-2)))
        run.add_argument('--once', action='store_true', help='Drain the queue, then exit.')
        if name == 'start':
            run.add_argument('--size', type=int, choices=(192,384,768), default=384)
    commands.add_parser('status')
    commands.add_parser('menu')
    add = commands.add_parser('add')
    add.add_argument('kind', choices=STUDIES)
    add.add_argument('age', choices=AGES)
    options(add)
    check = commands.add_parser('inspect')
    check.add_argument('key', help='id@version from the registry')
    check.add_argument('cache', type=Path)
    options(check)
    args = parser.parse_args()
    q = Queue(default_home())
    if args.action == 'menu':
        kinds = {'1': 'wing', '2': 'horn'}
        ages = {'1': 'baby', '2': 'young', '3': 'adult'}
        sizes = {'1': 192, '2': 384, '3': 768}
        def pick(question, choices):
            while True:
                value = input(question + ' ').strip()
                if value in choices:
                    return choices[value]
                print('Velg et av tallene.')
        kind = pick('1 Vinge   2 Horn', kinds)
        age = pick('1 Baby   2 Ung   3 Voksen', ages)
        size = pick('1 Rask   2 Normal   3 Detaljert', sizes)
        print('Lagt i kø', q.add(kind, age, priority=20, size=size)[:7])
        if not q.public_status()['active']:
            print('Åpne START for å kjøre køen.')
    elif args.action == 'status':
        print(json.dumps(q.public_status(), indent=2))
    elif args.action == 'add':
        print(q.add(args.kind, args.age, args.priority, args.size))
    elif args.action == 'inspect':
        print(q.inspect(args.cache, args.key, args.priority, args.size))
    else:
        if not 1 <= args.threads <= 1024:
            parser.error('Angi 1 til 1024 CPU-tråder')
        return work(q, args)


if __name__ == '__main__':
    import sqlite3
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        print('Stoppet. Køen er lagret.')
    except (RuntimeError, ValueError, OSError, sqlite3.Error, subprocess.SubprocessError) as exc:
        print('Kunne ikke starte.', exc)
        sys.exit(1)

"""Offline review of the local queue. Only known outputs can become links."""
from collections import Counter
from datetime import datetime
from html import escape
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
import time


STATES = {'running': 'Pågår', 'queued': 'I kø', 'parked': 'Parkert', 'done': 'Ferdig'}
KINDS = {'wing': 'Vinge', 'horn': 'Horn', 'inspect': 'Modellkontroll'}
AGES = {'adult': 'Voksen', 'young': 'Ung', 'baby': 'Baby'}
ANGLES = [('hero', 'Skrått'), ('front', 'Forfra'), ('side', 'Skrått fra siden')]


def _title(row):
    kind = KINDS.get(row['kind'], 'Oppgave')
    age = AGES.get(row.get('age'))
    return f'{kind} · {age}' if age else kind


def _number(value, digits=0):
    return f'{value or 0:,.{digits}f}'.replace(',', ' ').replace('.', ',')


def _queue_item(row):
    state = row['state']
    return (f'<li class="{state}"><span class="badge">{STATES[state]}</span>'
            f'<strong>{_title(row)}</strong><small>{row["id"][:7]}</small>'
            f'<span>Forsøk {_number(row["attempts"])} av 3</span></li>')


def _card(home, row):
    folder = f'outputs/{row["id"]}'
    title = _title(row)
    images = ''
    links = ''
    for name, label in ANGLES:
        if row['kind'] == 'inspect':
            label = {'hero':'Skrått','front':'Profil','side':'Skrått forfra'}[name]
        url = f'{folder}/{name}.png'
        if (home / url).is_file():
            images += (f'<a href="{url}" title="{label}" aria-label="{title}, {label.lower()}">'
                       f'<img loading="lazy" src="{url}" alt="{label}"></a>')
    files = [('report.json', 'Rapport')]
    if row['kind'] in ('horn', 'wing'):
        files = [('model.blend', 'Blender'), ('study.glb', 'GLB')] + files
    for name, label in files:
        url = f'{folder}/{name}'
        if (home / url).is_file():
            links += f'<a href="{url}">{label} <span aria-hidden="true">↗</span></a>'
    backend = escape(str(row.get('backend') or 'Ukjent'))
    details = (f'{backend} · {_number(row["elapsed"], 1)} s · '
               f'{_number(row["triangles"])} trekanter')
    return f"""<article>
      <div class="views">{images or '<p>Bildene mangler lokalt.</p>'}</div>
      <div class="info"><h3>{title} <small>{row['id'][:7]}</small></h3>
      <p>{details}</p><div class="links">{links or 'Filene mangler lokalt.'}</div></div>
    </article>"""


_CSS = """
*{box-sizing:border-box}
body{margin:0;background:#081321;color:#eff6ff;font:15px/1.5 "Segoe UI",system-ui,sans-serif}
main{width:min(1180px,92%);margin:auto;padding-bottom:52px}
header,li,h3,.links,.stats,.brand{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
header{padding:23px 0;border-bottom:1px solid #26374c;justify-content:space-between}
.brand{color:#f5cd86;font-size:14px;letter-spacing:.13em;font-weight:700;text-transform:uppercase}
small,p,.stats,li>span:last-child{color:#a8bdd6}
small{font:13px ui-monospace,monospace}
h1{font-size:clamp(31px,5vw,45px);letter-spacing:-.035em;line-height:1.1;margin:30px 0 14px}
h2{font-size:21px;margin:28px 0 10px}
h3{font-size:19px;justify-content:space-between;margin:0}
.stats{font-size:14px;gap:10px 22px}
b{color:#fff;margin-right:4px}
.active{color:#85e4cb}
ul,article{margin:0;padding:0;background:#102035;border:1px solid #263b53;border-radius:16px;overflow:hidden}
li{padding:13px 18px;font-size:14px}
li+li{border-top:1px solid #26374c}
li>span:last-child{margin-left:auto;font-size:13px}
.badge{background:#223853;border-radius:20px;min-width:75px;text-align:center;color:#cfe3fa;padding:4px 8px;font-size:13px}
.running .badge{color:#ffda93;background:#49391f}
.parked .badge{color:#ffb3ac;background:#472831}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,328px),1fr));gap:18px}
.views{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:3px}
.views a{min-width:0;min-height:0}
.views a:first-child{grid-row:span 2}
.views img{display:block;width:100%;height:100%;aspect-ratio:1;object-fit:contain;background:#bde1fc}
.views p{grid-column:span 2;text-align:center}
.info{padding:16px}
p{margin:6px 0 14px;font-size:14px}
.links{gap:6px}
.links a{font-size:14px;line-height:40px;padding:0 12px;background:#1c314b;color:#e5efff;text-decoration:none;border-radius:8px}
.links a:first-child{color:#f5cd86;background:#342f27}
a:hover,a:focus-visible{outline:2px solid #ffcf7e;outline-offset:-2px}
footer{border-top:1px solid #26374c;margin-top:28px;padding-top:14px;color:#a8bdd6;font-size:13px}
@media(max-width:480px){
 header{padding:16px 0;gap:6px}
 li{padding:12px;gap:8px}
 li>span:last-child{margin-left:0}
 .links a{padding:0 8px;font-size:13px;line-height:44px}
 .info{padding:12px}
}
"""


def write_gallery(home: Path, status: dict):
    rows = [r for r in status['jobs'] if re.fullmatch('[0-9a-f]{32}', r['id'])
            and r['state'] in STATES and r['kind'] in KINDS]
    counts = Counter(r['state'] for r in rows)
    stats = ''.join(f'<span><b>{counts[s]}</b> {name.lower()}</span>' for s, name in STATES.items())
    queue = ''.join(_queue_item(r) for state in ('running', 'queued', 'parked')
                    for r in rows if r['state'] == state)
    cards = ''.join(_card(home, r) for r in rows if r['state'] == 'done')
    window = 'Viser de siste 100 jobbene · ' if len(rows) == 100 else ''
    refresh = ''
    label = 'Køen er stoppet'
    if status['active']:
        label = '<span class="active">● Aktiv ved siste oppdatering</span>'
        refresh = '<meta http-equiv="refresh" content="12">'
    stamp = datetime.now().strftime('%d.%m.%Y kl. %H.%M.%S')
    hint = '<p>Hver form fyller sin egen ramme. Åpne et bilde for å se detaljene.</p>' if cards else ''
    document = f"""<!doctype html><html lang="nb"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">{refresh}
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self' file:">
    <title>Blenderverksted · Dragon Isles</title><style>{_CSS}</style></head>
    <body><main><header><div class="brand">
    <svg width="34" height="30" viewBox="0 0 36 30" fill="currentColor" aria-hidden="true">
    <path d="M1 27Q8 18 8 7Q18 -2 35 3Q25 4 19 10L25 9Q17 14 15 20Q10 19 1 27Z"/>
    </svg>Dragon Isles</div><div>{label}</div></header>
    <h1>Blenderverksted</h1><div class="stats">{stats}</div>
    {'<h2>Jobbkø</h2><ul>'+queue+'</ul>' if queue else ''}
    <h2>Resultater</h2>{hint}
    <div class="grid">{cards or '<p>Ingen resultater ennå.</p>'}</div>
    <footer>Oppdatert {stamp} · {window}Kun på denne maskinen · En fullført jobb gir ingen godkjenning i Asset Pipeline.</footer>
    </main></body></html>"""
    with NamedTemporaryFile(dir=home, mode='w', delete=False, encoding='utf-8') as stream:
        temp = Path(stream.name)
        stream.write(document)
    try:
        for attempt in range(4):
            try:
                temp.replace(home / 'index.html')
                return
            except PermissionError:  # A browser can hold the old file briefly on Windows.
                if attempt == 3:
                    raise
                time.sleep(.08)
    finally:
        temp.unlink(missing_ok=True)

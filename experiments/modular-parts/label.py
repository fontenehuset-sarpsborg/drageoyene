"""python3 label.py in.png cells.json out.jpg   Writes the type names on a sheet (needs Pillow)."""
import json, sys
from PIL import Image, ImageDraw, ImageFont
NAMES = dict(fire="Ild", water="Vann", nature="Natur", electric="Lyn", smoke="Røyk", dark="Mørke", earth="Jord", light="Lys", ice="Is",
             wind="Vind", steam="Damp", rock="Stein", metal="Metall", sand="Sand", lava="Lava", poison="Gift", psychic="Psyke", chaos="Kaos")
im = Image.open(sys.argv[1]).convert("RGB"); d = json.loads(open(sys.argv[2]).read().strip().splitlines()[-1]); g = ImageDraw.Draw(im)
font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", im.width // 75)
w, h = im.width / d["cols"], im.height / d["rows"]
for i, k in enumerate(d["cells"]):
    g.text((i % d["cols"] * w + w * .06, i // d["cols"] * h + h * .04), NAMES.get(k, k), font=font, fill="#1d2b45")
im.save(sys.argv[3], quality=88)

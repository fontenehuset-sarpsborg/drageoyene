# Modulære dragehorn, eksperiment 1.0

Et forsøk som står for seg selv. Det brukes ikke av spillet, portalen eller modellregisteret, og skal ikke slås sammen før eieren har sammenlignet resultatene. Resultat og anbefaling står i [REPORT.md](REPORT.md).

## Kjør

Kjør fra denne mappen, med Python-miljøet for Blender som `production` allerede bruker (`requirements-blender.txt`). Siden med skyvere trenger også `npm ci` i `production`, for three.js og esbuild. Ingen nye pakker.

```
python lab.py horns out/horns.glb                    # de 12 hornene
python lab.py heads out/heads.glb                    # på et nøytralt leirehode
python lab.py ages out/ages.glb                      # baby, ung, voksen
python lab.py one out/x.glb --id ram-coil            # ett par, klart til å festes
python lab.py tripo out/tripo                        # oppsett for 4, 6 og 12 horn
python lab.py split inn.glb out/split.glb            # skill og mål løse horn
python lab.py bend inn.glb out/bend.glb              # juster dem
python lab.py measure out/measure.json               # trekanter, hull, klaring, tid
python blender/render.py out/heads.glb out/heads.png # bilde
python viewer/make.py out/hornverksted.html          # siden med skyvere, én fil
python -m unittest tests.test_horns                  # 15 tester
python tests/parity_dump.py out/par.json && node tests/parity.mjs out/par.json   # siden lager samme form som Python
```

## Filer

| Fil | Hva |
| --- | --- |
| `recipes/horns.json` | De 12 oppskriftene. Et nytt horn er en ny linje her. |
| `hornlab/core.py` | Selve formen. `RANGES` viser alle verdier og grenser, `for_age` lager aldrene. |
| `hornlab/coats.py` | Mønstrene. De er uavhengige av formen og kan deles mellom horn. |
| `hornlab/mount.py` | Festepunkt på hodet, og kontroll av rot, midtlinje og øye. |
| `hornlab/hybrid.py` | Deler en GLB, finner rot, spiss og midtlinje. `reshape` flytter de opprinnelige trekantene, `remake` lager et lett horn på nytt. |
| `hornlab/layout.py` | Plassering der ingen horn skjuler hverandre fra fire sider. |
| `viewer/horn.js` | Samme form i nettleseren. Endres `core.py`, må denne endres likt. |
| `testdata/head.glb` | Leirehode laget her. Ingen produksjonsmodell er brukt. |
| `results/` | Målingene bak rapporten. |

Mål er i hodebredder. +Y er ut av skallen, +X mot snuten, +Z mot høyre.

## Kjente begrensninger

- Bare ett hode, et leirehode. Ekte hoder trenger egne festepunkter for hver alder.
- Siden viser ikke skyvere for grener, riller og fasetter, og kontrollerer ikke ugyldige oppskrifter slik Python gjør.
- Ytterlige kombinasjoner kan få flaten til å krysse seg selv. `fold` over 1 varsler om det.
- Splitteren leser ikke komprimerte GLB-filer. Horn som er smeltet sammen, blir ikke delt.
- Har hornet skrå underside, kan retningen bli skjev. Forgreninger må sees på av noen.
- Splitteren er bare prøvd på horn laget her og gjort ujevne, aldri på en fil fra Tripo.
- Åpning på fysisk telefon er ikke prøvd.

## Videre for ChatGPT

1. Vent på eierens valg i REPORT.md. AI-vurderingene her er ikke eiersvar.
2. Rett Strider, Screw, Antler og Frost. Hold Drill og Scythe utenfor. Lag aldersbilder for de åtte hornene som mangler det.
3. Når et hode har gyldig eiersvar for nøyaktig den versjonen: legg det inn i `HEADS` i `mount.py`, og kjør `heads` og `measure`.
4. Endre én ting om gangen i oppskriften, tegn bildet, se på det, og la en annen vurdere det.

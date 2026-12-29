# Modulære dragedeler, eksperiment 1.1

Et forsøk som står for seg selv, ved siden av [horneksperimentet](../modular-horns/README.md). Spørsmålet er om metoden for horn også virker for haler, vinger, nakke, rygg, bein og klør. Ingenting her brukes av spillet, og grenen skal ikke slås sammen før eieren har valgt vei.

Alle 72 former som er beskrevet for de 18 typene er bygget, sett på og dømt av en uavhengig AI-kritiker. Dommen er 9 gode, 49 der metoden passer men formen må tegnes om, og 14 der metoden ikke passer. Se `results/critic.json`. Det er ikke et eiersvar.

## Kjør

```
python sheet.py tail out/tail.png            # horn, ridge, wing eller tail
python limbs_sheet.py legs out/legs.png      # bein og klør, eller fold
python viewer/make.py out/delverksted.html   # siden der alt kan prøves
python -m unittest tests.test_parts
```

Samme miljø som horneksperimentet. Ingen nye pakker.

## Filer

| Fil | Hva |
| --- | --- |
| `partlab/forms.py` | Fem byggemåter: rør, oppblåst omriss, dreid form, blokk, og sammensatt |
| `partlab/catalogue.py` | De 72 formene |
| `partlab/limbs.py` | Bein, klør og vingen som kan foldes |
| `shapes.json` | Beskrivelser, farger og omriss, hentet fra våre egne typeskisser |
| `viewer/` | Farge, overflate, mønster, bevegelse og partikler som egne valg |
| `pictures/`, `results/` | Bilder, dommer, målinger og foreslått vei for hver form |

## Kjente feil

- Vingene er flate. De bør bygges på nytt på `folding()` i `limbs.py`.
- `folding()` strekker noen kanter opptil 40 prosent når vingen er helt lukket. Den er ikke prøvd med skjelett eller på en kropp.
- Deler på nakke og rygg står oppå kroppen uten myk overgang.
- Kaoshalen krysser seg selv fordi tegningen gjør det.
- Beina er for glatte og smale. De er en prøve på grensen, ikke et forslag.
- Bevegelse skjer bare i visningen. Den er ikke koblet til kampklippene.
- Siden er prøvd i nettleser i telefonstørrelse, ikke på en fysisk telefon.

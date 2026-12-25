# Standard for dragefiler

Kontrolleres av `npm run assets -- <mappe>`. **Feil** stopper filen. **Advarsler** er foreløpige grenser som skal settes på nytt når eierens telefon er målt.

## Fil og rom

| Tema | Regel | Kontroll |
| --- | --- | --- |
| Format | Én GLB med alt inni. Ingen Meshopt eller KTX2 ennå, fordi portalen ikke kan vise det. | Feil ved løse bilder |
| Mål | En voksen drage er 6 enheter lang. Ekte størrelse i spillet settes i data. | Feil utenfor 5,5 til 6,5 |
| Retning | I filen: +X mot snuten, +Y opp, +Z mot dragens høyre. | Følger av riggverktøyet |
| Nullpunkt | På bakken, midt under dragen. | Feil hvis føttene ikke står på 0 |
| Skall | Ett tett skall per del. | Feil ved åpne kanter eller punkter uten bein, fra riggrapporten |

glTF anbefaler +Z framover. Vi bruker +X fordi alle eksisterende modeller, skulpturer og prototypen gjør det.

## Skjelett

- Bein har faste navn per familie, se `src/dragons/families.ts`. Venstre og høyre heter `.L` og `.R`.
- Three.js fjerner punktum i navn når filen lastes. Bruk `loadedName()`.
- Høyst fire bein påvirker hvert punkt.
- Ny riggfamilie: legg den til som `planned`, bevis den på én ekte modell, og sett den så til `proven`. Kontrollen avviser familier som ikke er bevist.

## Festepunkter

| Navn | Bruk |
| --- | --- |
| `socket.mouth` | Pust, prosjektiler og bitt |
| `socket.crown` | Horn, kroner og hodeutstyr |
| `socket.hit` | Der angrep treffer |
| `socket.back` | Ryggdeler og effekter |
| `socket.tailtip` | Flamme, finne og haleangrep |

Kollisjonsformer og kameraankre legges til når kampprøven i fase 3 viser hva som trengs.

## Bevegelser

- Navnene er små engelske ord: `idle`, `walk`, `bite`, `flap`. Neste: `run`, `turn`, `hit`, `sleep`, `fly`, `greet`.
- Bevegelser står på stedet. Spillet flytter dragen med `walkSpeed` fra manifestet, så føttene ikke glir.
- Et klipp starter på tid 0. Et klipp som gjentas, har samme første og siste stilling.
- Angrep har `hitAt`, andelen av klippet der treffet skjer.

## Foreløpige grenser

| | Grense | Prøvene | Grunnlag |
| --- | --- | --- | --- |
| Trekanter | 25 000 | 19 600 til 20 000 | Prototypens kampmodeller hadde 25 000 til 31 000 |
| Tegnekall | 3 | 1 | Kropp, vinger og én del til |
| Tekstur | 1024 piksler | 1024 | Rundt 5 MB grafikkminne mot 21 MB ved 2048, regnet ut |
| Filstørrelse | 2 MB | 1,1 MB | |

Tegnekall gjelder én drage uten skygge. LOD og teksturkomprimering tas inn hvis målingen viser at det trengs.

## Teksturer

- Én fargetekstur. Ingen malte skarpe skygger, for de blir feil når dragen snur seg.
- Matt overflate: metall 0, ruhet 0,8.
- **Kommer:** en maske med fire områder (kropp, buk, aksent og detaljer), så en drakt kan byttes uten å farge buken.

## Opphav og versjon

- Filen heter fingeravtrykket sitt. En ny fil er en ny versjon, aldri en erstatning.
- Manifestet peker på modellen den er laget av, hvor den kom fra og hvilke rettigheter som gjelder.
- Verktøy skriver alltid `draft`. Bare eieren kan gjøre den til `approved`.

## Strekk

Rapporten fra riggverktøyet teller kanter som strekkes til mer enn dobbel lengde. Det er et varsel om hvor man skal se, ikke en dom. Se alltid på bildene.

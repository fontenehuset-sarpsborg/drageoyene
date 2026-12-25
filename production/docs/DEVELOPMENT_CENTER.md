# Development Center 2.0

Dagens portal fortsetter å være stedet eieren bruker. Den får nye deler etter hvert som de trengs. En ny portal bygges ikke ved siden av.

## Prinsipp

Et laboratorium er spillets egne deler med ekstra knapper. Playground bruker samme filer, samme laster og samme bevegelser som spillet skal bruke. Kan ikke en del brukes begge steder, er den bygget feil.

## Fra fjorten laboratorier til fem steder

| Sted | Dekker | Når |
| --- | --- | --- |
| **Drager** | Architecture Lab, Dragon Factory, Rigging, Animation, Material Studio, Asset Registry | Nå. Bygger på Asset Pipeline. |
| **Playground** | Dragon Playground, VFX Lab, Performance Lab | Nå. Første utgave finnes. |
| **Kontoret** | Agent Center | Ferdig. |
| **Kunnskap** | Knowledge Base, Release Center | Første utgave finnes: ferdigheter, erfaringer og kilder. |
| **Kamp og verden** | Combat Lab, World Builder | Fase 4 og 6. |

## Neste i portalen

1. **Vis riggede drager.** En dragefil skal kunne spille alle bevegelsene sine i portalen. Den viser allerede klipp i GLB-filer, men er ikke prøvd med de nye.
2. **Drageoversikt.** Én rad per arkitektur med det som er gjort: referanse, modell, rigg, bevegelser, stadier, ytelse og godkjenning. Lages av manifestet, føres ikke for hånd.
3. **Levering uten Tripo-lenke.** I dag kan bare filer hos Tripo legges klar til henting. Riggede filer må kunne legges klar fra det private repoet.
4. **Mer i Kunnskap:** ukens funn, hvilke ferdigheter hver oppgave brukte, og status for produksjonsmetodene. Vent til det finnes nok å vise.
5. **Playground inn i portalen** når den har fått flere bevegelser.

## Dette må løses

- Portalen og spillet deler nettadresse. Portalen bør få sin egen, se [INFRASTRUCTURE](INFRASTRUCTURE.md).
- Synkronisering med det private repoet er laget for noen hundre oppføringer, ikke for 3000 former. Oversikter må være én fil per tema.

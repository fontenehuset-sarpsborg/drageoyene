# Dragon Isles · prosjektstatus

> Gjelder prototypen, som er fryst. Det nye arbeidet står i [production/NOW.md](production/NOW.md).

**Nå: [Functions Lab](design/FUNCTIONS-LAB.md) og Studio 4.1 med [Asset Pipeline](design/ASSET-PIPELINE.md).** Hovedspillet er fryst siden julaften. Tallene under beskriver spillet slik det ble kontrollert 20. desember.

**20. desember 2026 · Production Foundation**

Utgangspunktet er [11.1 Emberfall med Frostspire-prøven](https://github.com/fontenehuset-sarpsborg/drageoyene/commit/f57f6dab3a0e4cf63d251bdee7685155893c0533). Oppdraget er å gi to etablerte arter ny anatomi gjennom hele oppveksten. Artsregisteret og spillernes slektstrær beholder de samme ID-ene.

[Spill](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/) · [Veikart](ROADMAP.md) · [Beslutninger](DECISIONS.md) · [Åpne saker](KNOWN-ISSUES.md) · [Arbeidsflyt](AGENTS.md)

## Innhold som kan telles

| Område | Status | Grunnlag |
| --- | --- | --- |
| Former i Starfall Nursery | **142 av ca. 300** · 47 % | 46 babyer, 46 ungdrager og 50 voksne. 4 startarter begynner som voksne. |
| Navngitte arter | 50 | [Drageboka](docs/species.mjs) har én side per art. De to Embertail-individene deler én side. |
| 3D-kroppstyper | 3 | Classic × 48 · Serpent × 1 · Wyvern × 1 |
| Avl | 46 oppskrifter, 9 generasjoner | [Foreldrepar](docs/pairings.mjs) og [vekst](docs/nursery.mjs). Fullført rede har 51 individer. |
| Starfall Cay | 11 beboere og 39 gjester | 11 minner og [77 spor](docs/trails.mjs). |
| Adventure World | 60 oppdrag | [Emerald Wilds og Emberfall](src/adventure/progress.mjs) har hver 15 kapitler, ti sideoppdrag og fem hemmeligheter. |
| Frostspire | [Egen prøve](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/frostspire/) | Sju isbaner og 365 daglige brett i rotasjon. Disse telles separat fra Adventure World. |

## Sammenlign de tre kroppstypene

| Kropp | Art i Dragon Book | Opphav i Starfall Nursery |
| --- | --- | --- |
| Classic | [01 · Embertail](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=ember) · `ember` | Voksen startart |
| Wyvern | [44 · Galehook](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=hook) · `hook` | Ribbonbolt × Squallfin, generasjon 5 |
| Serpent | [28 · Ribbonbolt](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=ribbon) · `ribbon` | Embertail × Galespark, generasjon 4 |

Velg **Baby**, **Young** eller **Adult** i Dragon Book for å studere oppveksten. [Ribbonbolt som baby](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=ribbon&age=baby) og [Galehook som ungdrage](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=hook&age=young) kan åpnes direkte. En forhåndsvisning gir ingen fremdrift i redet. Sparring viser voksenmodellen med Embertails kampregler. I Adventure spiller du med lagets faktiske regler.

### Spilltest fra et nytt rede

1. Åpne [Starfall Nursery](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#nursery), velg **Discover** og følg side 44 med **Show guided pair**.
2. Fra en ny profil går veien via Ashdrift, Tempest, Galespark, Ribbonbolt, Copperhide og Squallfin til Galehook. Foreldrene må bli voksne før de kan få egne egg.
3. Sammenlign de tre aldersformene til Ribbonbolt og Galehook. Åpne spillet på nytt underveis. Sjekk at navn, foreldre og alder stemmer med tiden som har gått.
4. Velg begge i [Adventure](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#adventure). Kontroller at voksenformene angriper i riktig retning og at et besøk i kamp lar eventuelle unger fortsette å vokse i redet.

## Verifisering og neste mål

Kjør `npm run foundation:status` for å oppdatere de fem første radene i tabellen. Tallet for kroppstyper beskriver hvor mange familier som har en representant. Wyvern og Serpent har foreløpig én art hver.

| Lokal kontroll 20. desember 2026 | Resultat |
| --- | --- |
| Spillregler, lagring og modeller | 48 grunnleggende og 383 utvidede tester besto i `npm run studio`. De 58 kontrollene i `foundation:check` er et utvalg som også sjekker at byggene er oppdaterte. |
| Oppvekst | Hele redet ble spilt gjennom uten nett med 46 klekkinger i Chromium og simulert tid. Alder og foreldre ble bevart ved ny innlasting. |
| Dragebok | Begge artene i alle tre livsstadier i Chromium og WebKit, inkludert portretter uten nett. Mobilstørrelser ned til 320 × 568 og 568 × 320. |
| Kamp | [Adventure-testen](qa/foundation-adventure.cjs) valgte begge artene gjennom lagmenyen, målte at begge ble tegnet og bekreftet skade ved angrep. Lag og slektstre var intakte etter omstart uten nett. |
| Modeller | [Modelltesten](qa/foundation.test.mjs) sjekket alle 50 kampmodeller. Den største bruker 35 av 36 deler. Alle 50 animerte GLB-filer ble eksportert og lest tilbake med fire animasjoner hver. |

Mobiltestene kjørte i nettlesere. Vi mangler fortsatt en [prøve på fysisk telefon](KNOWN-ISSUES.md).

Neste mål er å la eieren prøve kampversjonene i [Functions Lab](design/FUNCTIONS-LAB.md) og velge retning for dyrking. Hovedspillet er fryst imens.

Når arbeidet med samlingen åpnes igjen, prøver vi én art til per ny kroppstype og ser om spillere kjenner igjen både arten og familien i liten størrelse. Før samlingen utvides, må vi også gi plass til [flere spor på øya](KNOWN-ISSUES.md).

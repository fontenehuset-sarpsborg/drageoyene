# Tester, miljøer, lagring og PC

## Dagens testtid, målt på GitHub

Hentet av Claude fra GitHub 25. desember 2026, fra siste grønne kjøring av hver: [Studio QA](https://github.com/fontenehuset-sarpsborg/drageoyene/actions/runs/51839664816) og [Development Center](https://github.com/fontenehuset-sarpsborg/drageoyene/actions/runs/51838541393).

| Arbeidsflyt | Tid | Tyngste del |
| --- | --- | --- |
| Studio QA | 518 s | Graphics Lab, 199 s |
| Development Center, Chromium | 566 s | Asset Pipeline 246 s, Kontoret 136 s |
| Development Center, WebKit | 495 s | Asset Pipeline 195 s, Kontoret 95 s |

Alle tre kjører på en vanlig endring i portalen. Studio QA kjørte også når bare et dokument var endret. Nå hopper den over endringer som bare gjelder `production/`.

**Endring 14** retter mye av dette, men kolliderer nå med hovedversjonen og mangler testen av Kontoret. **Forslag:** hent testoppsettet derfra i en ny, liten endring.

## Testnivåer i produksjon

| Nivå | Når | Hva | Mål | Status |
| --- | --- | --- | --- | --- |
| Quick | Hver endring | Lint, typer, regler, raske tester | 15 til 60 s | Laget. Rundt 3 s på arbeidsmaskinen, i tillegg til oppstart. |
| Feature | Endring i `apps/` eller en modul | Én nettleserreise for den delen | 1 til 3 min | Når Playground har en stabil oppførsel å teste |
| Asset | Ny dragefil | Bare filen som er ny | Sekunder | Kontrollen finnes. Kobles på når filene har fast sted. |
| Integration | Endring i kjernen | Kamp, lagring og server sammen | Under 5 min | Fase 4 |
| Nightly | Hver natt | Alt, simuleringer og ytelse | Uten grense | Fase 4 |

Portalen, spilltestene og produksjonen avbryter utdaterte kjøringer. Portalen og produksjonen bruker hurtigbuffer og starter bare når relevante filer er endret. Alt er låst til fingeravtrykk.

I tillegg kjører `updates.yml` hver mandag, se [INTELLIGENCE](INTELLIGENCE.md).

## Miljøer

| Miljø | Hva | Status |
| --- | --- | --- |
| development | Egen maskin og Playground | Finnes |
| staging | Hver godkjent endring på egen adresse | **Trenger eierens ja.** GitHub Pages gir bare ett nettsted per repo. |
| production | Bare når eieren trykker | Venter til fase 5. Dagens spill røres ikke. |

**Forslag:** Et eget repo `dragon-isles` med sin egen Pages-adresse til staging. Det koster ingenting og skiller det nye fra prototypen. Vurder en vert med egne adresser per endring når flere skal prøve samtidig.

## Lagring av modeller

| Type | Hvor nå | Senere |
| --- | --- | --- |
| Kode, dokumenter, landemerker og manifest | Offentlig repo | Samme |
| Originaler, skulpturer og referanser | Privat repo | Samme til det nærmer seg 1 GB |
| Riggede filer | Privat repo | Objektlager |
| Filer spillet laster | Finnes ikke ennå | Objektlager med CDN, navngitt etter fingeravtrykk |
| Forhåndsbilder | Portalen lager dem | Samme som filene over |

- **Regnestykke:** 3000 former à 1,1 MB er 3,3 GB. Deler artene kropp og bare bytter tekstur, er en ny drakt rundt 150 KB.
- **Velg tjeneste** når ti drager er godkjent. Kravene er gratis eller billig utlevering, private og offentlige områder, og ingen binding. Ingen tjeneste er tatt i bruk.
- Spillet laster manifestet først og en drage når den skal vises. Navnet er fingeravtrykket, så en fil kan ligge i hurtigbufferen for alltid og kontrolleres når den kommer.

## PC-en med RTX 4070 Ti

Riggingen trenger ikke PC-en. Den tar 13 sekunder i skyen uten skjermkort. PC-en er nyttig til mange drager på én gang, fine forhåndsbilder, større teksturer og modeller som kjører lokalt.

**Forslag i tre trinn:**

1. **For hånd.** Eieren kjører ett ferdig skript i en egen mappe. Ingen tilgang utenfra.
2. **Kø.** PC-en spør det private repoet etter oppdrag når den er på. Den åpner ingen porter. Den godtar bare kjente oppdragstyper med kontrollerte verdier, kjører i en egen brukerkonto og leverer resultatet som en ny versjon.
3. **Flere oppdragstyper** når kø og logg har virket en stund.

Alt må også kunne kjøre uten PC-en. Trinn 1 krever at eieren installerer Blender eller Python og sier ja.

# Dragon Creator 1.0, brukerflaten

Status: **utkast, klart for gjennomgang**. Ikke eiergodkjent, ikke slått sammen, ikke koblet til Studio. Bygger på modellversjon `2182ec5d`. Alt arbeid ligger i denne mappen.

## Hva du kan gjøre

- Trykke på en kroppsdel og dra i den. Begge sider følger med. Dra på bakgrunnen for å snu, bruk to fingre for å gå nær.
- Bruke navngitte skyveknapper med tall for de samme valgene. Størrelse og form er hver for seg.
- Starte fra Original, Smidig eller Kraftig, og endre videre.
- Se 11 bevegelser, stoppe, spole, se originalen i samme øyeblikk og se bare formen uten farger.
- Angre, gjøre om, nullstille ett valg, en del eller alt.
- Lagre utkast med navn, åpne, duplisere, bytte ut, slette med angre, laste ned og hente inn.

## Bygg og prøv

Fra `production` etter `npm ci`:

```
node apps/dragon-creator-ui/build.mjs <ut.html>
node --test apps/dragon-creator-ui/test/*.test.mjs
node apps/dragon-creator-ui/test/browser.cjs <mappe med modeller> [mappe for bilder] [flow|320x568|360x640|844x390|1280x800]
```

`npm test` tar ikke med disse testene. Det krever en endring i en fellesfil. Den bygde siden er én fil uten modeller. Modellene velges på enheten, sjekkes mot avtalt SHA-256 og sendes ikke noe sted. Siden har en regel som stopper alle kall ut.

## Testlogg, 27. desember 2026

Alt er prøvd på **simulert skjerm** i Chromium med ekte trykk og drag. **Ingen fysisk mobil er prøvd**, så fart, varme og følelse i fingeren er ukjent.

| Prøve | Resultat |
| --- | --- |
| Innstillinger, historikk, bibliotek, import, filer, utsnitt | 11 av 11 tester |
| Hele dragen synlig ved største mål, alle bevegelser, 390 × 844 | 594 av 594 bilder |
| Det samme på 320 × 568, 844 × 390 og 1280 × 800, uten Voksen med deler | 198 av 198 på hver |
| Knapper minst 40 px, innenfor skjermen og ikke dekket, også 360 × 640 | bestått |
| Angre, gjør om, lagre og åpne midt i en bevegelse | nøyaktig samme figur |
| Bevegelse valgt mens en annen går | alle 11 overtar helt |
| Drag på kroppen flytter ikke kamera, heller ikke på nært hold | bestått |
| Baby har ikke vingestilling | bestått |
| Redusert bevegelse, raske bytter, feil fil, to faner, full lagring | bestått |

Tre uavhengige agenter prøvde å felle første utgave, og en fjerde prøvde den rettede. Feilene de fant er rettet og de viktigste har egne tester. Utgaven etter siste rettinger er prøvd med testene, ikke av en ny agent. Dette er AI-kontroll, ikke eiersvar.

### Ikke prøvd

- **Den ekte `adult-parts.glb` og `01-1024.jpg`.** De fantes ikke der dette ble laget. Horn, manke, rygg og halespiss er prøvd på en simulert erstatning (`test/harness.mjs`) med samme punktnumre. Kjør nettlesertesten med de ekte filene før godkjenning. Den bruker dem automatisk når de ligger i mappen.
- Safari på iPhone.

## Kjente begrensninger

- Et lagret bibliotek som ikke kan leses blir stående urørt. Nye utkast varer da til siden lukkes.
- Utkast og modeller ligger i nettleseren på enheten. En privat fane eller en innebygd forhåndsvisning kan glemme dem. Last ned det som skal beholdes. Inne i en annen side kan ikke filer lagres. Da kopieres innstillingene som tekst.
- Vingene foldes ikke helt, og ingen deler byttes. Panelet lover det heller ikke.

## Ønsker til modellen, for Codex

1. Muskler, bryst og vingespenn flytter bare rundt 5 til 9 px på en mobilskjerm fra midten til ytterst. Et større trygt område vil gjøre formingen tydeligere.
2. `apiVersion` og profilene virket som avtalt. Ingen endringer trengs for denne utgaven.

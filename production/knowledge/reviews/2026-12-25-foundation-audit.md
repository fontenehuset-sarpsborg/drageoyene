# Gjennomgang av fundamentet

25. desember 2026. Fire undersøkelser utenfra og én kritiker ble holdt opp mot det som ble bygget samme dag. Bevisene ligger i `knowledge/research/`.

## Dette holder

| Område | Vurdering |
| --- | --- |
| Egen rigging i Blender uten skjerm | Ingen ferdighet, tjeneste eller AI-modell som ble funnet, er bedre for firbente med vinger. Ingen av dem har målte resultater for slike kropper. |
| Én familie, ett bevegelsesbibliotek | Gjør overføring av bevegelser unødvendig. Ferdige verktøy gir ulike beinnavn fra gang til gang. |
| Three.js med vanlig WebGL | Seks drager er rundt 120 000 trekanter og 6 tegnekall. WebGPU løser ikke noe vi sliter med. |
| JPEG-teksturer på 1024 piksler | Seks drager bruker rundt 34 MB grafikkminne, regnet ut. Komprimerte teksturer kan vente. |
| Regler uten tegning, klokke eller løs tilfeldighet | Gjør tusenvis av prøvekamper mulig uten nettleser når kamp skal bygges. |
| Manifest med fingeravtrykk | Nok for de neste årene. |

## Feil som er rettet

| Funn | Rettet | Bevis |
| --- | --- | --- |
| Claude leste ikke fellesreglene | `CLAUDE.md` henter inn `AGENTS.md` | Kontrolleres i `npm run check` |
| Dragen blinket til grunnstillingen etter hvert bitt | Siste stilling holdes | Testen falt fra 1 til 0 før, og holder nå |
| Bein ble liggende i grafikkminnet når drager ble byttet | Ryddes | Egen test |
| Målingen på telefon kunne ikke sammenlignes | Fast vinkel, andel sene bilder, varsel om strømsparing, prøve med færre piksler og ett minutts varmetest | Prøvd i Chromium |
| Filformatet ble bare kontrollert av oss selv | Khronos sin offisielle kontroll er med | Alle tre filene er gyldige |
| Riggrapporten så strekk, men ikke sammenklemming eller hopp i gjentakelser | Begge måles. Hopp stopper filen, sammenklemming står bare i rapporten | En drage med en vingefinger som vrir seg gjennom klippet, blir stoppet |
| GitHub Actions var låst til merkelapper som kan flyttes, og bygget for en Node-versjon som er fjernet | Låst til fingeravtrykk, nyeste hovedversjon | Fingeravtrykkene er sjekket mot GitHub. Alle fire kontroller grønne på endring 18. To portaltester måtte kjøres to ganger |
| Pakker var løst låst, og Blender ikke i det hele tatt | Nøyaktige versjoner og fingeravtrykk | Prøveinstallasjon med krav om fingeravtrykk |

## Det vi hadde oversett

1. **Lisens på repoet.** Riggverktøyet bruker Blenders Python-modul. Skript som deles offentlig og bruker den, skal ha en lisens som passer med GPL. Repoet har ingen lisens. Modellene påvirkes ikke. **Eieren må velge.**
2. **Kommersiell rett til modellene.** Tripo gir ikke slike rettigheter på gratisabonnement. Abonnementet 25. desember må bekreftes.
3. **Three.js er åtte utgaver bak.** Ny utgave endrer lyset. Oppgraderingen er billigst før eieren godkjenner utseendet, og bør vente til midten av januar.
4. **Membranene i vingene har ingen egne bein.** Derfor foldes de stygt.
5. **Filene er tunge på form, ikke tekstur.** Rundt 0,87 av 1,1 MB. Ved 3000 former er det der det er noe å hente.

## Ikke gjort, med vilje

- Ingen større endring i oppbygningen. Ingen funn tilsa det.
- Ingen ny tjeneste, konto eller betaling.
- Bildetester av 3D venter til utseendet er godkjent og Three.js er oppgradert. Ellers må alle fasitbilder lages på nytt.
- Yttergrenser rundt dragen i bevegelse, så drager utenfor bildet hoppes over. Trengs i spillet, ikke i Playground.

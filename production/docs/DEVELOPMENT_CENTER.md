# Development Center 2.2

**Dragon Isles Dev Studio** er appnavnet. Dagens portal fortsetter å være stedet eieren bruker. Den får nye deler etter hvert som de trengs. En ny portal bygges ikke ved siden av.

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

## Fra oppgave til tilbakemelding

1. Hjem viser neste oppgave fra `production/NOW.md`. Bildet er en stilreferanse. Dragon Factory henter siste aktive utgave av hver modell fra `data/assets.json`.
2. Åpne Playground. Koble til den private mappen eller velg en GLB-fil. Portalen kontrollerer filstørrelse, SHA-256 og bevegelsene. De tre første pilotene ligger i `rigged/2026-12-25-pilot/`. Senere filer hentes fra `files/<sha256>.glb`.
3. Velg en annen modell eller utgave for sammenligning. Begge følger samme kamera, lys og prosent av bevegelsen. Den øverste eller venstre er den du vurderer. Den som skriver neste oppgave kan sette startpunktet med `<!-- review strider-adult-base flap 50 -->` på en egen linje.
4. Portalen viser AI-ens vurdering av denne filen i denne utgaven. En uavhengig kontrollør skal se bevegelsene og sammenligne dem med stilarket. Etter tre mislykkede forsøk parkeres problemet og neste uavhengige oppgave kan starte.
5. Du kan omgjøre en avgjørelse i Playground. Velg «Be om endringer» og skriv hva du ser. Versjon, klipp og prosent følger kommentaren. Ditt eget svar går foran AI-vurderingen. Det utgir ingenting og endrer ingen spilldata.
6. Se svaret under Vurdering. Uten tilkobling ligger svar lokalt i nettleseren. Kontroller at synkroniseringen er ferdig før du fortsetter på en annen enhet. I den private mappen får neste AI opplysningene under `assets/` sammen med historikken. Ta med allmenne erfaringer i kunnskapsbasen uten å gjengi private kommentarer.

Arkiv åpner prototypen og de eldre laboratoriene. For lokal gjennomgang og testnivåer, se [TESTING](TESTING.md).

## App og oppdatering

Legg adressen for portalen til på hjemskjermen fra Safari. Den har eget ikon inspirert av Classic 2.5 og stabilt navn «Dev Studio». Fjern den gamle snarveien hvis iOS har beholdt navnet «142 drageformer». Publiserte oppdateringer sjekkes i forgrunnen hvert minutt, og forsiden henter nye modeller rundt hvert 45. sekund. Under redigering og i Playground vises et oppdateringsvalg i stedet for å avbryte arbeidet. Det private arbeidsområdet synkroniseres automatisk når koblingen er åpen. Face ID er kun en valgfri måte å beskytte GitHub-nøkkelen på.

## Smart Sync

Se [Smart Sync 1.0](SMART_SYNC.md) for lokal modellcache, felles kontrakt for Claude og ChatGPT og den skrivebeskyttede broen til Mac og jobb-PC.

## Neste i portalen

- Mål på en fysisk telefon og sjekk at store filer og sammenligninger fungerer der.
- Vis ytelse, manglende stadier og referanser etter hvert som vi får pålitelige tall for hver modell.

## Dette må løses

- Portalen og spillet deler nettadresse. Portalen bør få sin egen, se [INFRASTRUCTURE](INFRASTRUCTURE.md).
- Synkronisering med det private repoet er laget for noen hundre oppføringer, ikke for 3000 former. Oversikter må være én fil per tema.

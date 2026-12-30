# Development Center 2.2

## Sveip

Velg [Sveip gjennom forslagene](../../docs/development-center/#pipeline?sveip) under Drager, eller start fra én arkitektur. Kortene hentes fra den private samlingen. Velg Studio, Stilprøver eller Tidligere utkast for å avgrense køen. Trykk på bildet for å se hele arket.

**Per alder** viser først Baby, så Young og Adult. Trykk på en annen alder for å endre rekkefølgen. Hver alder har eget svar, kommentar og grunner. **[Hele kortet](../../docs/development-center/#pipeline?sveip=kort)** viser tidligere helhetsvurderinger og gir ett valg for serien, også når du ser nærmere på en enkelt alder. Begge visningene deler det ene svaret for Mech og bosser som kun har Adult.

Sveip mot høyre for Liker. Sveip mot venstre for Tegn om. Kryss av for Stil, Kjedelig, For mye eller For realistisk. Flere valg er mulig, og alle er frivillige. «Senere» utsetter det aktuelle valget. Angre siste valg i økten eller endre tidligere svar under Mine valg i den aktuelle visningen.

Arbeidsområdet lagrer svar privat per forslag, versjon og bildeavtrykk. Aldersvalg på tredelte kort bruker `studio-age-swipe-v1` med alder. Hele kort og enkeltstående Adult bruker `studio-swipe-v1`. Ekstra skisser av typen `studio-swatch-v1` ligger bare i sveipekøen. Godkjenninger, oppdrag og produksjonsprosent er uendret.

## Modellgalleri

Åpne en arkitektur og velg en modell. Hvert av de 20 kortene har plass til ett voksenbilde. Velg et kort for å se Baby, Young og Adult, eller bare Adult for Mech og boss. Trykk på en alder for større bilde. Fire vinkler åpnes fra alderen når det finnes et eget sett for den.

Under Vurdering ligger gjeldende forslag, eldre utgaver og svar. Under Prosess ligger planen og hvert produksjonssteg. Et prosenttall bygger på leverte steg. En skisse fyller ingen 3D-steg. Grunnmodellen har fortsatt egen lenke med aldersvalg og historikk.

Bildene ligger i den private samlingen. En forhåndsvisning angir utsnitt per alder med fire relative tall, fra venstre, fra toppen, bredde og høyde. Nye ark har `panels` på forslaget. Et gammelt ark kan få en separat `studio-panels-v1` med samme mål og bildeavtrykk. Det endrer ingen originaler eller eiersvar. Bare aktiv åpning av originalen henter bildefilen fra arkivet.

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

## Runde 3 · 30. desember 2026

### Wyvern · samleark

Gå til [Ild](../../docs/development-center/#pipeline/wyvern?plan=fire) eller [Natur](../../docs/development-center/#pipeline/wyvern?plan=nature). Åpne hvilearket i utgave 2 og velg «Åpne og vurder arket». Først kontrolleres bildefilen og koblingen til det private forslaget. Velg «Godkjenn arket», «Endre noe» eller «Vent». «Tillat fire vinkler» er et eget valg etter godkjenning. «Angre» trekker svaret tilbake. Et vanlig svar under skissen er fortsatt en kommentar.

Før arbeidstegninger kontrollerer agenten den private originalens størrelse og SHA-256, koblingen med `matchSheet`, og `sheetDecision` mot siste synkroniserte arbeidsmappe. Bare `approved` med `scope: reuse` på gjeldende `concept-sheet` med formål `four-views-only` gjelder for front, venstre, bak og høyre i tre aldre. Tillatelsen omfatter ingen bestilling, 3D eller bruk i spillet. Ny utgave trenger ny ID og nytt svar. Eldre forslag uten tilknyttet versjon fungerer som før.

### Fra plan til svar

1. Åpne **Drager → Modellplan**. Hvert kort har en prosent, en oversikt per alder og en liste over manglende steg. Se [Wyvern](../../docs/development-center/#pipeline/wyvern?plan=all) og [Mech](../../docs/development-center/#pipeline/mech?plan=all). Søk eller vis bare kort med ubesvarte forslag.
2. Bruk **Nytt arkitekturforslag** for hele kroppen eller **Nytt modellforslag** på ett kort. Velg alder. Legg gjerne ved en PNG, JPG eller WebP på opptil 10 MB. Fem Wyvern-ark er lagt i privat deling, to for Ild, to for Natur og ett for de tre voksne.
3. **Svar** samler forslag, vurderinger, leveranser og notater. Et svar gjelder forslaget slik det så ut da du svarte. «Ta med i AI-køen» lager et arbeidsnotat. Det starter ingen jobb. Kontroller delingsstatus før du bytter enhet.
4. **Bygg** åpner Mine drager først i Creator. **Mer** har en egen gruppe for AI-verktøy. Tidligere adresser virker fortsatt.

### Hvordan fremdrift regnes

Hvert modellkort har ett konseptark. Hver alder har seks steg. De dekker 3D-fil, rigg og mimikk, animasjoner, tekstur, effekter og mobilkontroll. Start med Adult. Trinkets og enkel bekledning telles én gang hver per arkitektur. Mech har 20 voksne og dermed 142 steg. Andre arkitekturer har 58 aldersvarianter og 370 steg. Hvert steg teller én gang. Antall igjen er mål minus leverte steg. Prosenten sier ingenting om tidsbruk.

Systemet finner basens stilark, gjeldende modellfiler og minst elleve registrerte klipp. Byttes en fil, må man vurdere de manuelle stegene for denne filen på nytt. Historikk, referanser, delbibliotek, innsendte forslag og svar gir ingen poeng. Bruk «Levert» med versjon eller bevis i merknaden for øvrige steg. Velg felles, egen eller annen tekstur før levering. Skissér flammer, partikler, lava eller andre effekter per type. Eldste måling for basen vises separat.

### Verktøy og kontroll

- Kjør `node studio/development-center/player-profile.mjs modell.glb` for et profilutkast. Kontroller kamera, øyne og bevegelsesrom ved alle klipp. Spillerprofiler ligger i `pipeline/player-profiles.json`. Bibliotek og modellside bruker samme utgaver og kan sammenligne med forrige. Miniatyrbilder av lokale filer lages på enheten når de blir synlige. Enheten trenger selve filen for å tegne et manglende bilde.
- Legg én leveranse per fil i `production/deliveries/`. Kjør `npm run devcenter`. Ved integrasjon i hovedgrenen, kjør deretter `node studio/development-center/release.cjs --write`, så `--check` og `npm run devcenter:check`. Siden serveres fra Git og må ha et oppdatert versjonsstempel ved publisering. Tidspunkt inngår ikke i datafilen.
- Første besøk trenger nett. Den lagrede utgaven kan starte uten nett etter fullført lagring. Private originaler må allerede finnes på enheten. Mobiltestene bruker isolerte nettleserprofiler og testdata. Fysisk iPhone, push og visning av alle private modeller på telefon gjenstår.

## Runde 2 · 30. desember 2026

| Område | Slik fungerer det |
| --- | --- |
| Venteliste | Hjem, Vurder, telleren og Kontoret bruker samme liste. Bare oppdrag med `needsOwner: true` i ventetilstand ber om svar. Ventende agenter beholdes i den delte oversikten også etter tre dager. Hvis indeksen mangler, leses statusfilene. |
| Modellkort | Sprite Adult B og Serpent M11b peker på hver sin versjon. Ja gjelder videre arbeid på den viste modellen. Gjenbruk er et eget valg. «Vent» lar deg åpne samme versjon under Utsatt selv etter en ny levering. |
| Oppdrag | «Send til AI» legger notatet i den private køen når synk lykkes. «Riktig forstått» bekrefter tolkningen. «Sett i gang» lager et oppdrag. En ny chat må fortsatt åpnes. Se [svar og oppdrag](STUDIO_NOTES.md). |
| Deling | Ny lagring oppdaterer meldingen ved avvist nøkkel. Åpne faner oppdager ny utgave. Ved samtidig redigering vises begge tekstene. «Behold begge» beholder den andre som eget notat. |
| Varsler | Bare når eieren må svare, med [stilleperiode 22–07](STUDIO_PUSH.md). Det sendes ingen oppsamling neste morgen. Ventelisten er tilgjengelig hele døgnet. |
| Mine drager | Lagrede drager, versjoner, navn, mapper, merker og favoritter følger den private synken og lokal sikkerhetskopi. Bilder og uferdig arbeid blir på enheten. Ved samtidige endringer bevares en kopi. En tom database betyr aldri sletting. |
| Privat kopi | Søndag 03.17 UTC lager den private arbeidsflyten en Git-pakke med alle tilgjengelige referanser. Den gjenoppretter og kontrollerer pakken før opplasting. Pakkene ligger i Actions i to døgn. Søndag 09.00 i Oslo kopierer en separat jobb dem til privat Drive under Dragon Isle → Archive → Dev Studio – ukentlige sikkerhetskopier. |

Ved gjenoppretting, bruk alle ytre ZIP-filer fra én dato i en tom mappe. Pakk ut gruppene og deretter `studio-restore.zip`. Kontroller delene og referansene som angitt i `RESTORE.md`. Behold den opprinnelige mappen. En kopi dekker det som var delt på GitHub ved kjøring, ikke usynkroniserte data på en telefon, innstillinger eller hemmeligheter i Actions.

**Kontrollert.** PR #119–132 i utviklingsrepoet og #8–10 i det private repoet. Egen kontroll av siste commit per endring. Chromium med to separate nettleserprofiler og simulert GitHub, gjenoppretting uten nett og samtidige redigeringer. 1 000 syntetiske utkast prøvd lokalt. Første virkelige Git-pakke ble gjenopprettet med 14 referanser. Sju filer i privat Drive ble kontrollert mot lokale SHA-256-verdier.

**Gjenstår.** Fysisk iPhone, push til en registrert telefon, første planlagte ukekjøring og prøve mellom to fysiske enheter. Hovedgrenen i det private repoet mangler vern mot sletting og tvangsoppdatering. GitHub krever oppgradering. Ved avslutningen av runde 2 var ny adresse og runde 3 uavklart.

## Runde 1 · 30. desember 2026

Eieren godkjente første runde etter en gjennomgang av hele Studio. Målet var at Studio bare sier det som er sant.

| Endring | Slik virker den |
| --- | --- |
| Deling | Toppen, Lagring og hvert svar bruker samme setning fra `shareState` i `studio.mjs`. «Delt» krever kontroll de siste fem minuttene og ingenting som venter. |
| Nøkkel | Stopper nøkkelen, sier Hjem hvorfor og tar imot en ny. Beskjeden står til nøkkelen er byttet, også når nettet forsvinner en stund. Datoen for utløp er valgfri, fordi GitHub ikke viser den til en nettside. |
| Kommentarer | En delt kommentar som ikke kan leses, blir liggende urørt. Resten deles. |
| Kontoret | Leser alle filer fra de siste tre dagene, ikke de 60 siste i alfabetet. En agent som venter, blir stående som «Venter» i alle tre dagene. Hjem viser de tre nyeste, sier hvor mange flere som venter, og har alltid plass til én som har stoppet og én som jobber. |
| Angre | Modellen venter på eieren igjen, også etter flere runder med endringer. |
| Lenker | En lenke til en modell som ikke er hentet, venter på synkroniseringen og åpnes av seg selv. |
| 3D | `src/devcenter/reach.ts` måler hvor langt modellen når gjennom hele bevegelsen, og `fit()` i `inspector.ts` lager utsnittet av det. Nye drager trenger ingen kameratall. Lys himmel er standard, og «Mørk» huskes på enheten. |
| Åpning | Uendrede filer lastes ikke ned på nytt. `start.js` sier fra når noe tar lang tid, og når en oppstartsfil ikke kommer fram. Rett etter en ny utgave kan en åpen fane fortsatt bruke gamle filer fra minnet. En ny fane retter det. |
| Tester | `qa/portal-tests.mjs` finner alle raske tester for portalen selv. Creator er med i byggesjekken. `qa/studio-trust-mobile.cjs` prøver punktene over. |

Ved slutten av runde 1 var fysisk iPhone og ekte utløpt nøkkel uprøvd. Mine drager er tatt med fra runde 2.

## Fra oppgave til tilbakemelding

1. Hjem viser neste oppgave fra `production/NOW.md`. Bildet er en stilreferanse. Dragon Factory henter siste aktive utgave av hver modell fra `data/assets.json`.
2. Åpne Playground. Koble til den private mappen eller velg en GLB-fil. Portalen kontrollerer filstørrelse, SHA-256 og bevegelsene. De tre første pilotene ligger i `rigged/2026-12-25-pilot/`. Senere filer hentes fra `files/<sha256>.glb`.
3. Velg en annen modell eller utgave for sammenligning. Begge følger samme kamera, lys og prosent av bevegelsen. Den øverste eller venstre er den du vurderer. Den som skriver neste oppgave kan sette startpunktet med `<!-- review strider-adult-base flap 50 -->` på en egen linje.
4. Portalen viser AI-ens vurdering av denne filen i denne utgaven. En uavhengig kontrollør skal se bevegelsene og sammenligne dem med stilarket. Etter tre mislykkede forsøk parkeres problemet og neste uavhengige oppgave kan starte.
5. Du kan omgjøre en avgjørelse i Playground. Velg «Endre noe» og skriv hva du ser. Versjon, klipp og prosent følger kommentaren. Ditt eget svar går foran AI-vurderingen. Det utgir ingenting og endrer ingen spilldata.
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

- Portalen og spillet deler nettadresse. Egen adresse er utsatt i påvente av en eierbeslutning, se [INFRASTRUCTURE](INFRASTRUCTURE.md).
- Synkronisering med det private repoet er laget for noen hundre oppføringer, ikke for 3000 former. Oversikter må være én fil per tema.

## Classic og typer

Fra Oversikt, Dragon Factory eller Mer åpner **Classic** (`#classic`) de samme visningene som i de private prøvene. Velg Modell for den vanlige vurderingen, Animasjon for 2.9, Kamp for 2.10 og 2.11c, Deler for 2.12 eller Effekter for 2.13. Velg Fullskjerm for mer plass. Animasjon og Kamp viser grunnmodellen. Under Deler og Effekter følger gjeldende oppskrift med mellom fanene i samme Studio-økt. Der kan du prøve den levende flammen med angrep, skade og nederlag, også i lagvisning.

Bygget deler Three.js med resten av Studio. Tomme visninger og kalibrering utledes fra produksjonskoden under `npm run devcenter`. Den private filen lastes bare i Studio, først fra enhetens lager og deretter gjennom eksisterende privat kobling eller filvalg. Størrelse og SHA-256 må stemme med den aktive, kalibrerte revisjonen før visning. Koden skriver ingen nye vurderinger. Ved ny grunnmodell må festene kontrolleres før kalibreringen flyttes.

**Typer** (`#typer`) åpner et separat designutkast uten krav om en modell. Kryss av kandidater. Under Vurder kan du kombinere én angrepstype med én eller to forskjellige forsvarstyper. Hver pil viser et åpent spørsmål. Typeparet teller én gang uansett rekkefølge. For n typer får vi n(n−1)/2 par og n² retningsbestemte vurderinger før samspillet mellom to typer bestemmes.

«★ Se 15 anbefalte» (`#typer?vis=anbefalte`) viser et forslag til første gjennomgang. Stjernen påvirker ingen avkrysninger. De ti typene fra prototypen pluss Metall, Gift, Insekt, Psyke og Lyd gir tre forslag per kroppsdel og 90 av 105 par med ulike plasseringer. «Fjern filter» viser alle 48.

Utkastet lagres lokalt i en egen IndexedDB. Kopier listen for gjennomgang med AI. Lim den inn i typevelgeren for å legge valgene til på en annen enhet. Ingen automatisk publisering, artsoppretting eller endring i kamp. Tre visuelle utgangspunkt i Classic begrenser ikke hvilke typer man kan velge.

## Elementer 1.0

Åpne [Elementer](ELEMENTS.md) fra Hjem eller Mer. Matrise (`#elementer`), Profiler (`#elementer/profiler`) og Utseende (`#elementer/utseende`) er tilgjengelige uten modell. Classic (`#classic/elementer`) viser tre faktiske 3D-prøver. De 18 valgene kommer fra eierens gjennomgang av den første typevelgeren og står uavhengig av lokale avkrysninger.

# Kommentarer i Dev Studio

Oppdater den private arbeidskopien av `dragon-isles-references` og sett `DRAGON_ISLES_REFERENCES` til roten av den. Kjør `npm run brief` i `production`. Se også `pending` i den private `design/QUEUE.json`. `confirmed` viser tidligere bekreftet forståelse. Notatene gir ingen fullmakt til å bygge eller godkjenne noe.

1. Les aktuell `workspace/thought/<id>.json`. Kontroller at typen er `thought`, at status er `queued` og at filsti og `updated` stemmer med køen. Hopp over slettede og endrede poster. Les også svar til akkurat denne revisjonen i `workspace/reply/` før du svarer.
2. Kjør én av kommandoene nedenfor fra `production`. Sett variablene til ID og tidspunkt for posten du leste. Bruk ditt eget agentnavn, `Claude`, `ChatGPT` eller `Codex`. Kopier `updated` nøyaktig fra filen du leste.
3. Kontroller den private hovedgrenen igjen før du deler. Hvis kilden er endret, les på nytt. Del bare den nye filen som verktøyet viser i `workspace/reply/`. Behold svarene som allerede finnes. La original, historikk og køfil ligge urørt. Studio fornyer køen ved neste synkronisering.

```sh
node tools/reply.ts Claude "$id" "$updated"
node tools/reply.ts Claude "$id" "$updated" review < tolkning.txt
node tools/reply.ts Claude "$id" "$updated" question < sporsmal.txt
node tools/reply.ts Claude "$id" "$updated" ready "$version"
```

Uten ekstra valg kvitterer du bare for at du har lest. `review` tar en kort norsk tolkning fra standard inn. Bruk `question` for ett konkret spørsmål ved tvil. Begge tar inntil 4000 tegn og avviser for lange svar. Hold tekstfilene private. Du kan legge til emnestier etter `review` eller `question`, for eksempel `gameplay/resources`. Bruk små engelske bokstaver, tall eller bindestrek med høyst seks undernivåer.

Bruk `ready` først når en ny modellfil for samme modell er levert i den private mappen. Oppgi ID-en fra det nye versjonskortet. Studio kontrollerer versjoner og filer før lenken vises. En kvittering, en tolkning eller en melding om ny versjon gir ingen modellgodkjenning.

## Oppdrag og svar siden sist

Bruk et oppdatert privat arbeidsområde. Uten lokal kopi, les aktuelle filer fra den private hovedgrenen med GitHub-tilkoblingen. Se `workspace/assignment/` for oppdrag og `workspace/approval/` og `workspace/thought/` for svar. Kontroller `workspace/reply/` for samme ID og `sourceUpdated`. Bare gjeldende revisjon teller. Å åpne listen gir aldri automatisk lesekvittering. Bruk kommandoen over når du faktisk har lest. Svarfilen skal deles i det private repoet før Studio kan vise kvitteringen.

Et oppdrag har eierens tekst i `text`, mål i `goal`, status i `state`, ansvarlig i `assignee`, forsøk i `attempts`, versjon i `version` og prisgrense i `priceLimit`. Null i prisgrense betyr ingen kjøp. Oppdater bare arbeidet du har tatt, med siste private filversjon som grunnlag. Før hvert forsøk med resultat og bevis. Bruk `done` eller `closed` når det er avsluttet. Kontroller alltid kilden og eierens fullmakt før oppstart.

Når eieren faktisk bestiller noe i chat, kan du lagre de nøyaktige ordene med `node tools/from-chat.ts <unik-id> < privat-sitat.txt` i production. Bruk bare den aktuelle bestillingen. Del den nye filen i den private mappen. Ikke legg sitatfilen i det offentlige repoet. En tolkning er aldri et sitat. Verktøyet lager ingen modellgodkjenning og kan ikke lese chathistorikk på egen hånd.

Oppdrag kan vise anslag med `--step "[2/5] Tester synkronisering"` i agent-status.mjs. Bruk faktiske milepæler. Uten teller vises kun rapportert status og klokkeslett. Se også [valgfrie pushvarsler](STUDIO_PUSH.md).

## Gameplay: felles register for spilldesign

Forsiden har Gameplay (Kontoret finnes fortsatt under Mer). Åtte startemner er Breeding, Resources, Farming, Combat, Moves, Minigames, Events og Island Building. De er emner, ikke vedtatte regler. Alle notater og emneprofiler ligger i det private arbeidsområdet, ikke i kildekoden til spillet.

- Bruk `workspace/thought/*.json` for ideer. `context` kan være `gameplay/combat`, `gameplay/moves` osv.; `topics` kan koble samme notat til flere emner uten å kopiere det. Se eksisterende emner før du lager nye. Eldre stier til de samme startemnene, som `gameplay/mechanics/resources`, grupperes automatisk i Resources. Originalstien og notatet bevares.
- Ved en samtale som avdekker en ny funksjon som ikke passer i eksisterende emne: lag et privat emne og et notat i `state: "note"` hvis eieren ikke uttrykkelig ber om gjennomgang. Ikke sett `queued`, `review` eller `confirmed` på egne antakelser. Opprett eller oppdater en emneprofil etter å ha lest de relevante notatene; ikke flytt eller slett originalnotater.
- En emneprofil er `workspace/gameplaytopic/gameplaytopic-<slug>.json`, med `type: "gameplaytopic"`, `id: "gameplaytopic-<slug>"`, `context: "gameplay/<slug>"`, `schema: 1`, `name`, `text` (kort nøytral beskrivelse), `icon` og `prompts` (inntil seks korte, åpne planleggingsspørsmål), `added` og `updated` som UTC ISO-tidsstempler. Bruk en unik slug med små engelske bokstaver, tall og bindestrek, maks 48 tegn. Eksempel: `gameplaytopic-trading` med `context: "gameplay/trading"`. Ikoner velges fra combat, farming, breeding, minigames, events, island, progression, adventure, abilities, ui, experimental, home, functions, assets, inspiration, more, star. Ikke legg HTML, SVG eller kode i dataene. En profil kan også tilpasse et startemne. Bruk versjonskontroll mot lest blob-SHA ved oppdatering. Eieren kan opprette nye emner direkte fra Gameplay. Uten profil vil nye stier i notatene også vises automatisk.
- **Klar for gjennomgang** er eksisterende `queued`: en bestilling om tolkning, ikke bygging. Når eieren spør «sjekk Combat-notatene og skriv din forståelse», les notater med dette emnet i `context` eller `topics`, også underemner. Oppsummer hvert notats status og samle en helhetlig forståelse med avklaringer. Ikke behandle umerkede notater som godkjente; kun markerede poster i køen får AI-svar etter prosessen over. Hvis eieren eksplisitt ber om en gjennomgang av løse notater, gi forståelsen i svaret, eller be om at de merkes før de oppdateres i køen. Ved behov skill mellom forslag, uklarheter, bekreftet forståelse og separat bestilt implementering.
- Kun eieren trykker «Riktig forstått». Ved redigering eller korrigering kreves ny tolkning av den nye revisjonen. Selv en bekreftet forståelse gir ikke fullmakt til å bygge mekanismen. Ikke endre spillregler eller starte produksjon fordi det finnes notater i kategorien.

Emner synkroniseres gjennom samme private workspace som kommentarer. Ingen ny tjeneste, automatisk AI-jobb eller ny spilldatabase.

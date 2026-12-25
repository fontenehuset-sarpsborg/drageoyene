# Dragon Isles · åpne saker

Gjennomgang 20. desember 2026. Sakene beskriver begrensninger og risiko ved videre utvikling. Oppgi berørt versjon, hvordan problemet kan gjenskapes og hvilken kontroll som bekrefter en rettelse når det kommer nye funn.

## Før flere arter og generasjoner

| Sak | Hva som kan gå galt | Kontroll som lukker saken |
| --- | --- | --- |
| K01 · Alle øyspor er brukt | 11 beboere × 2 handlinger × 4 værvalg gir 88 kombinasjoner. 11 minner og 77 spor bruker alle 88. En ny gjest trenger nye valgmuligheter eller en annen spormekanikk. | Utvid [sporene](docs/trails.mjs). Vis at gamle funn bevares og at hver ny gjest har en entydig rute med [testen av feltguiden](qa/world-guide.test.mjs). |
| K02 · Vekst etter generasjon ni | [Veksttabellen](docs/nursery.mjs) har tider til og med generasjon ni. En lengre slektslinje vil mangle varighet. | Bestem en tid eller øvre grense før en oppskrift går dypere. Test fremdrift og gjeninnlasting ved begge aldersskiftene, med og uten leksjoner. |
| K03 · Større portrettark | [Byggingen av portrettene](studio/build-bloodline.cjs) legger alle ikonene på én rad med 144 piksler per art. Ved 100 arter blir arket 14 400 piksler bredt. Flere tester forventer nøyaktig 50 arter. | Prøv et større ark på mobil. Del det i mindre ark ved behov. Kontroller første og siste art samt alle radskifter uten nett. Bevar kontrollen av alle tidligere sidenumre. |
| K04 · Felles avlsregler ved flere søsken | I Starfall Nursery kan en art bare klekkes én gang. To Embertails finnes fra start. En ny oppskrift som trenger to individer av en annen art, kan fungere i laboratoriet og være umulig på øya. | Spill gjennom alle nye [foreldrepar](docs/pairings.mjs) fra et nytt øyrede. Bruk [reglene for Starfall Nursery](qa/world-nursery.test.mjs) i tillegg til laboratorietesten. |

## Før nye kroppstyper og lansering

- **K05 · Flere kampmotorer.** [Kampanjen](docs/game.mjs), [Daily](supabase/functions/game-api/game.mjs) og [vennedueller](supabase/functions/duel/game.mjs) har ulik kode. Sammenlign resultatet av de samme trekkene ved endringer i delte regler. Kjør [Daily-testene](qa/combat.test.mjs) og [duelltesten](qa/duel.test.mjs). Dokumenter hvilke regler som faktisk deles før eventuell sammenslåing.
- **K06 · Fysisk mobil og skysynkronisering.** Kontroller på faktiske enheter at spilleren kan starte med gammel lagring, oppdatere, gå uten nett og gjenoppta en kamp. Prøv samme testkonto på to enheter dersom skyfunksjonene skal inngå i lanseringen. Logg enhet, nettleserversjon, varighet og eventuelle tap av fremdrift.
- **K08 · Høyre øye på unge drager.** Babyer og ungdrager har et innsunket høyre øye og en lys stripe på kinnet når de ses fra høyre side. Funnet 24. desember 2026 i Development Center, som bruker samme [modellbygger](src/lab/bloodline/growth.ts) som spillet. Kontroller begge sider av alle tre kroppstyper etter en rettelse, og bygg portrettene på nytt.
- **K07 · Frostspire.** Prøven lagrer lokale rekorder uavhengig av Adventure. Før de kobles sammen, test en spiller med eksisterende isrekorder og en annen med uferdig Emberfall. Begge skal beholde sine tidligere prestasjoner.

## Development Center

- **K09 · Nivåer i Combat Lab.** Arena har ikke nivåer i spillet. Laboratoriet øker liv og angrep med et fast tillegg per nivå. En versjon som bygger på nivåer, trenger egne regler før den kan inn i spillet.
- **K10 · Den smarte motstanderen.** Den velger det beste trekket akkurat nå og vurderer ikke svaret fra spilleren. Målinger mot den sier lite om dyktige spillere.
- **K11 · Kampmotoren og nye spillregler.** Combat Lab bytter ut bestemte uttrykk i spillets kode når det bygges. Endres de, stopper byggingen til sømmen er oppdatert. Versjoner som er lagret før endringen, viser et varsel.
- **K12 · 3D på ekte telefon.** Asset Pipeline er prøvd i nettleser på datamaskin, ikke på en fysisk telefon. Store teksturer vises i mindre størrelse, men modeller med svært mange trekanter kan fortsatt bruke mer minne enn telefonen har. Lukkes når eieren har importert og sammenlignet en modell på sin egen telefon.
- **K13 · Store modellfiler.** Deling av filer over 40 MB er ikke prøvd mot ekte GitHub. Grensen i portalen er 95 MB. Hold modellene under 40 MB til det er kontrollert.
- **K14 · Meshopt og KTX2.** Modeller med slik komprimering kan lagres og delvis telles, men ikke vises. Eksporter uten, eller med Draco.

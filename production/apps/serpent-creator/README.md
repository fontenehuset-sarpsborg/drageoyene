# Serpent · Sjøkrone (historikk)

**Avsluttet 29. desember 2026.** Sjøkrone og Coilback er kun til sammenligning. Mobilprøven utgår. Se [beslutningen](../../docs/DECISIONS.md) og [ny arbeidsmåte](../../docs/DRAGON_PRODUCTION_STANDARD.md#3-velg-råmodell). Opplysningene nedenfor gjelder bare Sjøkrone.

## Historisk visning i Studio

I Studio viste Sjøkrone tre aldre, åling, bitt, svømming og overgang til hvile. Dragon Creator viste seks spesialdeler, kroppsform, utstyr, farger og mønstre. Originalene ligger privat.

Tre separate kropper med 40 ryggledd hver, kjeve, øyne, krage og halespiss. Baby har 16 152 trekanter. Young og Adult har 16 568 hver. Hver animasjonsfil inneholder elleve klipp. Vannovergangene går fra hvile via `rise` til `swim` og fra `swim` via `settle` til hvile. Hver av seks grupper har tolv grunnformer og én ekstra. De tolv utstyrspunktene har tre valg per punkt.

## Kontroll på PC

Fra production med prosjektets installerte pakker, kjør `node --test apps/serpent-creator/index.test.mjs`. Sett SERPENT_GLB_DIR til mappen med baby.glb, young.glb og adult.glb for full modellprøve. Kjør også `node apps/serpent-creator/parts-verify.mjs <mappe> --full`. Den leser alle tre kontrollsummene fra samme liste som mobilprøven. Registrer aldri en PC-prøve som telefonresultat.

Kjederiggen ble kontrollert på filene 9547e954, fc415d0a og 60b074c2. Sammenhengende, lukkede skall kontrolleres hver for seg. To skall rundt samme ledd må ikke oppheve hverandre. Etter flytting av halen og samordnet bevegelse i kveilen var det ingen utslag over 0,04 ved avstandskontrollen på 25 tidspunkter per klipp. Dette er et overslag basert på tverrsnitt. Delkontrollen har også prøvd 15 444 kombinasjoner av klipp, tidspunkt, alder, kroppsvidde, delstørrelse og sett.

Ved levering forelå en teknisk og visuell AI-vurdering for prøving. Poeng for fysisk telefon ble stående åpne. Ingen poeng, prøver eller svar følger med til ny Serpent.

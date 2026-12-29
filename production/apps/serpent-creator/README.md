# Serpent · Sjøkrone

Ny Serpent fra bunnen for tre aldre. Modellene ligger privat. Coilback er et historisk forsøk. Gange erstattes av åling og flyging av svømming. Test med full utrustning på telefon før siste poeng.

## Prøv i Studio

Åpne Serpent i Asset Pipeline, velg alder og prøv åling, bitt og overgangen fra svømming til hvile. Bruk Sjøkrone for å se alle seks spesialdelene sammen. Åpne Dragon Creator for å endre kroppsform, utstyr, farger og mønstre. En tilkoblet privat mappe henter modellene etter kontrollsum. Enheten beholder originale forsøk.

Tre separate kropper med 40 ryggledd hver, kjeve, øyne, krage og halespiss. Baby har 16 152 trekanter. Young og Adult har 16 568 hver. Hver animasjonsfil inneholder elleve klipp. Vannovergangene går fra hvile via `rise` til `swim` og fra `swim` via `settle` til hvile. Hver av seks grupper har tolv grunnformer og én ekstra. De tolv utstyrspunktene har tre valg per punkt.

## Kontroll på PC

Fra production med prosjektets installerte pakker, kjør `node --test apps/serpent-creator/index.test.mjs`. Sett SERPENT_GLB_DIR til mappen med baby.glb, young.glb og adult.glb for full modellprøve. Kjør også `node apps/serpent-creator/parts-verify.mjs <mappe> --full`. Den leser alle tre kontrollsummene fra samme liste som mobilprøven. Registrer aldri en PC-prøve som telefonresultat.

Kjederiggen ble kontrollert på filene 9547e954, fc415d0a og 60b074c2. Sammenhengende, lukkede skall kontrolleres hver for seg. To skall rundt samme ledd må ikke oppheve hverandre. Etter flytting av halen og samordnet bevegelse i kveilen var det ingen utslag over 0,04 ved avstandskontrollen på 25 tidspunkter per klipp. Dette er et overslag basert på tverrsnitt. Delkontrollen har også prøvd 15 444 kombinasjoner av klipp, tidspunkt, alder, kroppsvidde, delstørrelse og sett.

Status ved levering er en teknisk og visuell AI-vurdering for prøving. Den fysiske telefonen må kjøre åling, svømming og retur til bakken før siste to poeng tildeles. Bruk fortsatt eiersvar for den nøyaktige ressursen før avledet arbeid.

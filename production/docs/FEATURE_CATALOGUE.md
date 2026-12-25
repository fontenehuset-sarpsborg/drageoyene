# Hva prototypen har, og hva som skjer med det

Ingenting slettes. Prototypen blir liggende spillbar. **KEEP** tas med som det er, **EXTRACT** betyr at vi henter ideen eller dataene, **REWRITE** bygges på nytt, **ARCHIVE** blir i prototypen, og **INVESTIGATE** avgjøres senere. Alle vurderingene er **forslag**.

| Del | Hvor | Hva skjer | Hvorfor |
| --- | --- | --- | --- |
| Arter, oppskrifter og tekster | `docs/species.mjs`, `docs/pairings.mjs` | EXTRACT | Innholdet er det dyreste å lage på nytt. Formen må bli data. |
| Regler for Arena | `docs/lab/arena/rules.mjs` | EXTRACT | Forutsigbar og godt testet. |
| Regler for Adventure | `src/adventure/combat.mjs` | EXTRACT | Gode ideer. Slås inn i én motor. |
| Kampanje, Master og Trials | `docs/game.mjs`, `docs/app.mjs` | ARCHIVE | Regler, data og skjerm i samme filer. |
| Wild-avl | `docs/game.mjs` | ARCHIVE | Tilfeldig sjeldenhet bryter kravene. |
| Klekking og stell | `docs/nursery.mjs`, `src/world/nursery.ts` | EXTRACT | Øyeblikket er godt. Tider og genetikk må om. |
| Slektstre | `docs/lineage.mjs` | EXTRACT | Individer med foreldre trengs videre. |
| Drageboka | `docs/lab/bloodline`, `docs/codex.mjs` | EXTRACT | Silhuett og ledetråd er gode grep. |
| Starfall Cay | `src/world` | INVESTIGATE | Sterk stemning. Ytelse må måles. |
| Tidehaven, bygg og dyrking | `docs/land.mjs`, `docs/care.mjs`, `src/island.ts` | REWRITE | Slås sammen med øya over. Dyrking får ny retning. |
| Sky League | `src/league` | REWRITE | Behold lik trening for alle i PvP. |
| Daily og vennekamp på server | `supabase/functions` | REWRITE | Mønsteret med omspilling er riktig. Kopiene er utdatert. |
| Lagring i skyen | `docs/cloud.mjs`, `schema.sql` | EXTRACT | Tilgangsregler og revisjonslås er gode mønstre. |
| Frostspire og eldre lab-er | `docs/frostspire`, `docs/lab/{cove,ember,formation,spar,combat}` | ARCHIVE | Fullførte forsøk. |
| Drager laget i kode | `src/lab/bloodline` | EXTRACT | Navn, timing og hvilefraser gjenbrukes. Formen erstattes. |
| Ferdigbakte bilder når 3D mangler | `studio/bake-*` | EXTRACT | Virker, og passer også de nye modellene. |
| Regeltester | `qa/*.test.mjs` | EXTRACT | Ferdig fasit for oppførsel. |
| Nettlesertester | `qa/*.cjs` | REWRITE | Få og korte reiser i stedet. |

## Verktøy vi bruker videre med en gang

| Del | Hvor | Hva skjer |
| --- | --- | --- |
| Asset Pipeline: import, kontroll, visning og sammenligning | `docs/development-center/pipeline`, `src/devcenter` | KEEP |
| Versjoner, godkjenning og logg | `docs/development-center/{approval,log,workspace,sync}.mjs` | KEEP |
| Kontoret og meldinger fra agenter | `docs/development-center/office`, `studio/development-center/agent-status.mjs` | KEEP |
| Levering fra Tripo | `studio/development-center/deliver.mjs` | KEEP |
| Combat Lab | `docs/development-center/combat` | ARCHIVE når ny motor finnes |

# Classic 2.9 · Animasjonslag

Prøven bruker de elleve [klippene i Classic 2.8](ANIMATIONS.md) uendret. Den samme dragen kan nikke mens den går, letter eller svever. Prøv «Leken» og «Undrende», velg «Nikk» og gjenta med «Stolt» og «Fokusert». Se «Rop» fra siden. Velg «Nullstill lag» under flyging for å se grunnbevegelsen fortsette.

Se også [kampbevegelsene i 2.10](COMBAT_MOTION.md) for angrep som flytter kroppen og reaksjoner på treff.

## Kjør lokalt

Legg den private GLB-filen og rapporten med samme grunnnavn i en privat mappe. Kjør fra production med de låste pakkene installert.

```sh
npm run playground -- private/rigged private/playground.html classic=Classic
```

Viseren lagrer ingenting. Ved blandet flokk virker bare det alle støtter. Solovalgene kommer tilbake når du bytter tilbake. Ytelsesmålingen bruker vanlige klipp uten lag. Den publiserte portalen beholder sin egen visning. Ingen ny GLB-fil, registrering, godkjenning eller synkronisering trengs for å gjenta prøven med v8.

## Bruk samme handling i to situasjoner

```ts
const unit = actor(dragon)
unit.play('idle')
unit.layers.set({ style: 'playful', expression: 'wonder', strength: 0.85 })
unit.layers.trigger('nod')

// I bildeløkken, med tid i sekunder
unit.update(dt)

// Etter nikket, når vi vil lette
unit.play('hover')
// Ved neste nikk, for eksempel når unit.playing er 'hover'
unit.layers.trigger('nod')
```

| Lag | Valg og ansvar |
| --- | --- |
| Grunnbevegelse | `play` styrer klippet, overganger, flyrute og treff. Beholder rot, poter og vinger. |
| Holdning | `natural`, `proud`, `playful`. Hals og hode leder. Halespissen følger den lekne bevegelsen. |
| Ansikt | `natural` følger klippet. `smile`, `focus` og `wonder` blander mot hver sin kombinasjon av fire former. Blikk og blunk styres fremdeles av viseren. |
| Handling | `trigger` gir true hvis nikk (1,15 s) eller lydløst rop (1,60 s) begynte. Returnerer false ved manglende støtte, pågående handling eller bitt. Ingen ventekø. |

Styrken fra 0 til 1 gjelder holdning og uttrykk. Valg glir inn og ut. Handlingene har egen klokke og fortsetter over skifter av grunnklipp. Når bittet faktisk starter, får handlingen 0,12 s til å tone ut. Hvis tegningen tar lang tid, bruker uttoningen bare tiden etter klippskiftet. `unit.layers.reset()` fjerner alle lag straks uten å flytte avspillingen i klippet.

## Når vi prøver en annen rigg

- Les `layers.capabilities`. Holdning og nikk krever `head`. Rop krever i tillegg `jaw`. `neck1`, `neck2`, `tail4` og `tail5` brukes der de finnes. Uttrykk krever fire separate former på samme mesh, `BrowLift_R`, `BrowLift_L`, `BrowFocus` og `CheekSmile`. Oppslag følger navn, uavhengig av rekkefølge.
- Modellen ser langs +X og har +Y opp. Bind i hvile. Ta av forrige lag før Three knytter nye spor til skjelettet og før hver oppdatering av mikseren. Legg bevegelsen på én gang etter klippet. Se [herd.ts](../apps/playground/herd.ts), [layers.ts](../apps/playground/layers.ts) og [accents.ts](../apps/playground/accents.ts).
- Bein med samme navn kan ha ulike proporsjoner. Kontroller vinkel, kontakt, sømmer og silhuett på hver kropp før gjenbruk. Følg [eierens godkjenningspunkt](AUTOMATION.md). Denne prøven gir ingen ny godkjenning av Classic. Angrep med forflytning eller slag med vingene krever egne forsøk.

## Hva er målt

Kjør `npm run check` for de faste testene, inkludert klipp uten ansiktsspor og én lang oppdatering mot 13 korte ved landing og bitt. Resten er egne målinger med den private Classic-modellen 26. desember 2026.

- Første forsøk strakte en kant til 211,4 % av hvilelengden ved leken holdning og nysgjerrig klipp. Lagene dempes nå når halsen allerede er bøyd. 3 492 prøver gjennom avspilleren og 2 832 ytterstillinger i Blender ga ingen kryss mellom trekanter uten felles hjørne. Største kantlengde var 198,14 %. Det gir liten margin ved nye kombinasjoner.
- 96 varianter av overgangen til bitt og 1 440 raske skifter er med i prøvene. I 352 målinger ga standardvalg, nullstilling og null styrke uten handling samme posisjon som v8. Under raske skifter nådde en pote 0,00183 enheter under bakken, også i 2.8.
- Kontrolløren review29 sammenlignet med stilarket og originalen, og prøvde eldre klipp. Rettet restuttrykk ved første binding av et nytt spor og skjulte valg i blandet flokk. I helfigur er smilet subtilt. Kontrollen i Chromium med mobilmål må følges opp på fysisk telefon.

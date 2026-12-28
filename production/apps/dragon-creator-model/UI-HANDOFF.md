# Oppdrag til Claude · Dragon Creator 1.0

Bygg et eget verktøy for å forme Classic på mobil. Målet er å kunne ta på dragen og endre den mens den beveger seg. Start med voksen med fire deler. Vis deretter Baby, Ung og Voksen med de valgene som finnes for hver. Gjør det enkelt å lage en ny variant og hente den frem igjen.

## Parallelt arbeid

- Bruk egen gren fra den avtalte modellversjonen. Endre bare `production/apps/dragon-creator-ui/**` inkludert tester og egen overlevering. Lever som utkast mot `codex/dragon-creator-model-v1`. La modellen, fellesfiler, pakker, Studio og hovedgrenen ligge. Felles status og innkobling håndteres samlet ved integrasjon. Beskriv ønskede modellendringer lokalt i UI-mappen.
- Les prosjektreglene, gjeldende produksjonsstandard og [modellavtalen](README.md). Bruk avtalen direkte fra søstermappen. Behold lastingen av private modeller lokal og utenfor repoet, for eksempel med en filvelger. Ingen publisering av filer, bilder, forhåndsvisninger, private adresser eller lagrede utkast. Ingen kjøp, nye tjenester, kontotilkoblinger eller endringer i spilldata.
- Hvis modellfilene mangler, bygg og test menyene med ekte kontrollbeskrivelser fra modulen. Vis tydelig at det mangler modell. Fortsett med de uavhengige oppgavene og oppgi hva som ikke kunne prøves.

## Første leveranse

1. La dragen fylle mesteparten av stående skjerm, med ett kompakt panel nederst. Trykk på kroppsdel for å velge den. Dra på valgt del for å justere symmetrisk. Dra på ledig bakgrunn for å dreie. Gi samme valg via navngitte skyveknapper og tydelige tall. Vis aktivt valg med både tekst og tydelig markering.
2. La størrelse og kroppsform virke uavhengig. Bruk alle tilgjengelige valg fra modellen. Tilby original, smidig og kraftig som redigerbare utgangspunkt. Ingen knapper som later som en hel vinge kan byttes eller foldes helt.
3. Spill de 11 medfølgende bevegelsene. Ta med pause, spoling, nøytral overflate og original ved samme tidspunkt og vinkel. Behold hele figuren synlig også med store horn og fullt vingespenn.
4. Lag angre og gjør om per fullført bevegelse, nullstilling per del eller alt, og et lokalt bibliotek med navn, duplisering og gjenåpning. Lagre bare versjonerte innstillinger, inkludert størrelse. Kontroller import og eksport av JSON. Behold utkast hver for seg ved aldersbytte. Gi aldri et utkast status som eiergodkjent.
5. Test på 390 × 844 og smalere, også med redusert bevegelse, raske bytter og feil fil. Bruk en annen agent til å prøve å finne feil på samme versjon. Test at angre, lagring og gjenåpning gjenskaper nøyaktig samme figur, at Baby ikke får ekstra vingestilling og at trekk på kroppen ikke samtidig snur kameraet. Sjekk at kun UI-mappen er endret mot avtalt utgangspunkt.
6. Lever privat forhåndsvisning, kort testlogg og utkast til endring. Skill tydelig mellom simulert skjerm og fysisk mobil. Vent med å slå sammen, koble til Studio eller gå videre til nye arkitekturer, kamp og øy.

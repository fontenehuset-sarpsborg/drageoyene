# Dragon Element Foundation 1.0

Designutkast i [Dev Studio](DEVELOPMENT_CENTER.md). Eieren har valgt 18 typer for gjennomgang. Ingen av styrkene, svakhetene, prosentene eller utseendene er låst. Det gamle spillet leser ingen av disse dataene.

## Prøv på telefonen

1. Åpne Elementer fra Hjem. Velg angrep og forsvar. Trykk på 75, 100 eller 125 prosent. Bare den ene retningen endres. Hele matrisen kan åpnes under valgene. Rader angriper, kolonner forsvarer. Trykk på en rute for å redigere. Veksle retning med pilknappen.
2. Se utslaget i Profiler. Prøv Jord mot Ild og Damp sammen. Startforslaget gir 140 prosent. Is mot samme par gir 60. Bytt til én type ved å velge Ingen.
3. Sorter på høyest eller lavest angrep, forsvar, antall svakheter og bytter. Undersøk spesielt Natur + Lyn og Jord + Is. Sjekk om Jord, Sand og Stein har ulike roller. Vurder også om det gir mening at Damp er en selvstendig type.
4. Åpne formskissen fra profilen. Bytt rekkefølge for å se den andre visuelle tolkningen med samme forsvar. I Utseende kan du slå av farger og prøve silhuetten. Det finnes 18 rene og 306 ordnede kombinasjoner som 2D-skisser. De er forslag for fremtidige navngitte arter.
5. Prøv de tre faktiske [Classic-visningene](CLASSIC_CREATOR.md) i 3D. Veksle Ild, Damp og Ild + Damp mens samme bevegelse står på pause. Sjekk særlig rygg og hale i hvile, under angrep og etter nederlag. Velg 3 mot 3 for å se lesbarheten på avstand. Laget viser den samme oppskriften seks ganger.
6. Åpne Utkast og deling i Matrise. Kopier teksten med koden til samtalen eller til en annen enhet. Hent en kopi leser hele teksten eller bare den avsluttende koden. En import erstatter matrisen, og kan angres.

## Hva tallene måler

[Startforslaget](../../docs/development-center/production/element-balance.mjs) har tre sterke og tre svake møter per enkelttype. Ulik rekkefølge av de to forsvarstypene gir samme resultat. Angrepets retning teller. Svak, nøytral og sterk gir henholdsvis −1, 0 og +1. Summen fra −2 til +2 gir 60, 75, 100, 125 og 140 prosent. To fordeler er dempet. En motstand utligner én fordel.

De 18 angrepene møter 18 enkelttyper og 153 par, totalt 3 078 tall. Hver forsvarsprofil teller én gang. Mottatt skade er gjennomsnittet mot 18 angrep med lik grunnskade. Angrep er gjennomsnittet av beste egne angrep mot hvert av de 171 forsvarene. I et bytte velger begge sitt beste angrep. Sammenligningen utelater initiativ, egenskaper, lag, evner og artstall. Tallene kan ikke brukes som sannsynlighet for seier.

Med dette første forslaget har 11 par tre svakheter, 58 har fire, 67 har fem og 17 har seks. Spennet brukes for å peke ut profiler som er verdt å vurdere etter redigering. En enkelttype gjør i snitt 100 prosent. Et par med fritt angrepsvalg gjør 110,21 prosent. Om enkelttyper skal få et særpreg i kamp er fortsatt åpent.

## Data og avgrensing

- Utkastet ligger lokalt i en egen IndexedDB. Typevelgerens 48 forslag, avkrysninger, spillagring, vurderinger og godkjenninger påvirkes ikke. Ingen opplasting. Ikke gå ut under lagring. Ved lagringsfeil kan du fortsatt kopiere. Konflikt mellom faner stopper videre lagring i den eldre kopien. Last på nytt for å hente lagret utkast.
- Koden DI-ELEMENT-v1 inneholder 324 valg i uforanderlig rekkefølge. Ingen private filer eller notater. Opp til 100 handlinger kan angres i en åpen økt. Lagringsformat, rekkefølge og regning må versjoneres sammen ved senere endringer.
- Classic bruker kun den kontrollerte v8-filen. Eventuell lagring av 3D-oppskriften skjer separat i Oppskrift. Matrisen endrer ingen kampanimasjoner. Skisser blir ikke automatisk arter, prosjektfiler eller ferdige modeller.

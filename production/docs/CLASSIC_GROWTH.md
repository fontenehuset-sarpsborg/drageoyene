# Classic 2.14 · Vekst

Visuell studie på Classic v8 i [Dev Studio](DEVELOPMENT_CENTER.md). Sammenlign Baby, Young og Adult med felles positur og samme oppskrift. [Planen for Species Creator](SPECIES_CREATOR.md) beskriver hva som skal prøves videre.

Aldrene er visninger av samme private modell. Det opprettes ingen nye modellfiler eller arter. Eiersvar, aldersgrenser i spillet og oppskrifter forblir urørt.

Se [Classic Evolution Concept](CLASSIC_EVOLUTION.md) for neste visuelle forslag. Den nye illustrasjonen ligger separat i Inspirasjon.

## Slik sammenligner du

Åpne **Classic → Vekst** eller velg **Sammenlign i 3D** fra Hjem. Studio bruker samme private modell som Deler. Trykk på en figur eller et aldersnavn for å se detaljene under raden. Alle tre følger samme tid, bevegelse, utseende og kameravinkel.

1. Prøv **Side** i hvile. Se etter en kortere snute, større øyne i forhold til hodet, rundere mage og mindre vinger hos Baby. Young har lengre bein og en slankere silhuett. Den voksne er målepunktet.
2. Slå på **Lik høyde** og **Silhuett**. Skjul navnene og prøv å sortere figurene etter alder. Lik høyde er omtrentlig i hvile. Vingespenn, positur og horn kan gi forskjellige utslag. Den store figuren fyller alltid sitt eget utsnitt.
3. Velg **Hode** for å følge blikket. Sammenlign Ild, Vann, Natur, Damp og Ild + Damp. Dra sidelengs for å snu alle tre, også når du har satt på pause.
4. Dra i tidslinjen gjennom bitt, avgang og landing. Kontroller haka, kontakten med bakken og hvor horn, nakkedeler og haleeffekt sitter. Avgang og landing stopper i siste positur. Ved redusert bevegelse starter visningen på pause.

## Grunnlag for Species Creator

Samme oppskrift og skjelett kan prøves i tre aldre uten at en art eller en lagret oppskrift får tre kopier. Bare viseren kjenner alderen. Den lager egne forekomster fra de samme modellbytene og bruker én tegneflate. Hver positur beregnes fra originalen, slik at endringer ikke summeres når du spoler. Proporsjoner, ansikt, hornfester og effekter tilpasses per alder. Originalens uttrykk og malte øyne følger med.

Tallene i growthPlan.ts er utprøving av innramming og størrelse. Formene i growthShape.ts er tilpasset anatomien og vektene på Classic v8. Andre arkitekturer trenger egne mål. De sju bevegelsene har felles timing for å gjøre forskjeller synlige. Egen rytme og personlighet per alder kan prøves senere.

## Hva vi kontrollerte

- En tidlig utgave lot potene gå under bakken ved avgang og landing. Vi tilpasset hvor langt kroppen senkes til beinlengden, og beholdt løftet i lufta. Kontroll ved 161 tidspunkter i hver overgang ga under 0,000002 enheter under bakken.
- Ingen selvkryss i 444 undersøkte positurer av Baby og Young. Ved spoling fram og tilbake ga 945 kombinasjoner av alder, utseende, bevegelse og tidspunkt samme ledd og uttrykk.
- En uavhengig kontrollør sorterte aldersformene på blandede silhuetter ved 65 piksler. Vi strammet inn nærbildene av de to yngste for å gjøre ansiktene lettere å sammenligne. Alle 50 kontrollerte helfigurene av Adult var pikselidentiske med forrige versjon i samme lys og kamera.
- Vurder fortsatt uttrykk og ytelse på fysisk mobil. Prøven gjelder én familie. Blindprøven med to arter, egne aldersfiler og vedtak om endelige former gjenstår.

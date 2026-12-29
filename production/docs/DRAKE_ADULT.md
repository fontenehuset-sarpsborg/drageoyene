# Voksen Drake i Asset Pipeline

Målet er å vurdere Rav fra kandidat 5 mot tegningen og Bevegelse 3 på samme skjerm. Bevegelse 4 er første registreringsforsøk for denne kroppen. Vingeløs, med fire bærende bein og bevegelig kjeve. Kilden og forrige prøve bevares privat.

## Avgrensning

- Bruk dagsaktuell hovedgren, ikke det eldre utkastet i #84.
- Kontroller GLB, rapport og spiller sammen. Se særlig etter kjeve ved avbrudd, profil ved gange, tenner og nakke bakfra.
- Behold tersklene for ledd, midtpunkt og filbudsjett. Ingen registrering av de to andre variantene før avvikene er forklart og rettet.
- En registrert prøve gir ingen tillatelse til nye ressurser. Sjekk nøyaktig versjon og innhold i Asset Pipeline før arbeid med avledede ressurser. Før en bestilling må omfang og pris avklares separat.

## Hva kontrollen viste

29. desember 2026. [Voksen i Pipeline](../../docs/development-center/#pipeline/drake?age=adult) og [Playground](../../docs/development-center/#playground/drake-adult-base@1) viser Rav. Bevegelse 4 er den første registrerte versjonen. Forrige visningsfil ligger fortsatt i sammenligningen. Eiersvaret følger registerversjonen og hele filavtrykket.

| Prøve | Bevegelse 3 | Bevegelse 4 |
| --- | ---: | ---: |
| Største glidning i modellens enheter, kroppslengde 6 | 0,02233 | 0,01611 |
| Største avvik under bakken med den samme målemetoden | 0,00397 | 0,00549 |
| Største andre differanse i målepunktene, fire bilder | 0,23987 | 0,24557 |
| Avbrutt bitt ved 0,64 sekunder, største kjevesteg ved 60 Hz | 2,407° | 2,407° |

Begge filer fikk samme avspiller og 140 overganger hver ved 48 Hz. Glidningen er målt ved potekontakt med kompensasjon for farten. Avbruddsprøven ved 60 Hz er separat. I tidligere prøveavspiller var største kjevesteg på Bevegelse 4 cirka 4,67°. Avspillerendringen kom begge utgaver til gode. Blikk og blunk er kalibrert for disse to filene i Studio. De åtte klippene og kjeven ligger i GLB-en.

En uavhengig kontrollør valgte Bevegelse 3 i fire av seks blandede bilderekker og fant ingen klar forskjell i de to andre. Den oppreiste holdningen i 3 gir et fyldigere bryst. 4 er valgt til vurdering for mindre glidning og tydeligere løft av bakfoten. Nesehornet, den lyse kjeven, brystet og de brede potene gjør kroppen gjenkjennelig. Profilen fungerer ved 65 piksler. Se særlig på det strenge blikket rett forfra, støttannen og nakkeplatene bakfra. Ingen ny grunnmodell anbefales nå.

### Korte stopp og rask start

En ekstra kontroll avslørte at høyre bakpote kunne gli etter en rask omstart ved 120 Hz. Det tilsvarer også halv fart ved 60 bilder i sekundet. Vi stoppet 35 prosent inn i gangsyklusen, ventet et sjettedels sekund og startet igjen. Det gamle steget låste poten til beinet var fullt strukket. Nå får den ta et eget steg når den når grensen, og hvert bein går tilbake til klippet uavhengig. En justering i høyden alene utløser ikke et nytt steg.

Maksimal glidning i de samme 140 overgangene ved fire tidssteg, i modellens enheter, målt i kode på faktiske filer. Det er ingen måling av telefonens bildefrekvens.

| Tidssteg | 3 etter retting | 4 før retting | 4 etter retting |
| --- | ---: | ---: | ---: |
| 30 Hz | 0,05036 | 0,05058 | 0,05058 |
| 48 Hz | 0,02233 | 0,01738 | 0,01611 |
| 60 Hz | 0,03015 | 0,03002 | 0,03029 |
| 120 Hz | 0,02924 | 0,15532 | 0,02997 |

Det lille utslaget ved 60 Hz og forskjellen mellom 3 og 4 ved 30 Hz er beholdt i tallene. Alle prøvene etter retting er under 0,06. Avviket under bakken er minst i 3 ved 48 Hz. Gjenta med 30, 48, 60 og 120 tidssteg per sekund, samme andel av klippet og samme tid før andre avbrudd. Testen uten modell har et bein uten eget løft som skal ta et steg og finne tilbake til startposisjonen. Begge testene feilet på den gamle spilleren.

## Gjenta kontrollen

Behold Tripo-kildene og den opprinnelige rapporten privat. Den gule leveransen heter amber. Bruk en egen registreringskopi med variant base og filnavn drake-adult-base.glb i rapporten. GLB-en er byteidentisk. Begge rapporter og oppskriften er bevart. Kildeavtrykket i registeret viser formen før rigging. Den eldre grenen med kandidat 4 skal ikke flettes inn.

Kjør fra prosjektroten med en privat mappe som inneholder registreringskopien og rapporten, og en egen sti til den eldre prøven.

```sh
(cd production && npm run assets -- "$RIG_DIR" && npm run check)
DRAKE_GLB="$RIG_DIR/drake-adult-base.glb" node --test qa/drake-player.test.mjs qa/drake-delivery.test.mjs
DRAKE_GLB="$PREVIOUS_GLB" node --test qa/drake-player.test.mjs
```

## Frem til 100 prosent

1. Se på voksen i Studio, sammenlign 4 og 3 og gi et eget svar i Playground. Sjekk svaret og avtrykket før andre ressurser bygges. Ingen godkjenning flyttes fra en eldre prøve.
2. Kontroller egne referanser, Tripo-kilder og rigg for Baby og Young. Hver bestilling trenger avklart pris og eget klarsignal. Hold proporsjoner og fotkontakt aldersspesifikke.
3. Fullfør til elleve ulike bevegelser per alder. Prøv brems med brystet, vending og kort utfall på voksen. Mål fotkontakt og overgang til hvile på nytt.
4. Bygg ut fra 17 til 72 grunnformer, tilpass alle 72 på begge yngre kropper og kontroller seks nye spesialdeler. Skill fem ansiktsdeler fra de seks ekstra formene.
5. Prøv materialer, mønstre, skjell, kropp, utstyr og effekter i Dragon Creator. Mål de tyngste kombinasjonene, integrasjonen og fullt sett på fysisk mobil. Ikke gi sluttpoeng for én enkelt voksenmodell.

Etter registrering gir mimikk i viseren og vektbærende bevegelse begge delmål for uttrykk. De øvrige delmålene er uendret. Ingen fysisk telefonmåling, ingen ny bestilling og ingen endring av spillet.

## Ny bevegelsesprøve på samme kropp

Behold Bevegelse 4 i registeret og bruk den uendrede kroppen til en prøve med elleve klipp. Kontroller oppbremsing, vending og hornutfall i normal og halv fart. Sjekk også at overganger fra de nye klippene går tilbake til vanlig gange. Kontroller de gamle klippene, festene, blikket og den forrige vurderingen separat. Et nytt filavtrykk krever eget svar før videre bruk.

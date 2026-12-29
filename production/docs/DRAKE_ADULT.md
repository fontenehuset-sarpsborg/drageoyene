# Voksen Drake i Asset Pipeline

[Rav i Pipeline](../../docs/development-center/#pipeline/drake?age=adult) bruker Bevegelse 5, registerversjon 2. [Prøv utgaven i Playground](../../docs/development-center/#playground/drake-adult-base@2). Sammenlign med Bevegelse 4 på samme skjerm. Den forrige modellen står i ro når den mangler valgt klipp. Svaret på hver fil må sjekkes separat i det private arbeidsområdet.

## Bevegelse 5 · 29. desember 2026

Behold den vingeløse Tripo-kroppen fra kandidat 5. Samme geometri, materialer, 37 ledd, 10 fester og åtte opprinnelige klipp. To bygg ga identiske filer på 1 661 088 byte. Kontroll av de åtte tidligere klippene ga null endrede piksler i 32 bildepar med to lysoppsett. Blikk, blunk og overganger ligger i Studio.

| Ny bevegelse | Tid | Se etter |
| --- | ---: | --- |
| Oppbremsing | 2,5 s | Brystet tar vekten. Alle fire poter står. |
| Vending | 4,5 s | Blikket leder, fire steg ut og fire tilbake. Se skrått forfra. |
| Hornutfall | 2 s | Bakpotene står mens hornet når frem ved 0,92 s. Prøv halv fart. |

I første prøve dreide potene like mye som kroppen. Ved brått skifte til gange gled de. Nå dreier kroppen 19° og potene 6°. Spilleren tar med stillingen fra siste bilde og fjerner restene av forrige steg. Retter potene seg etter en vending, får de 0,4 sekunder. Ved avbrudd innen 0,16 sekunder har kroppen knapt beveget seg, og vanlig overgang på 0,3 sekunder fungerer bedre. Ved 30 Hz sank glidningen fra 0,09125 til 0,02709 ved omstart etter 1/15 sekund.

Målt på 110 punkter under potene. Tre nye sløyfer uten sprang. Ved direkte avspilling i 60 Hz var største glidning 0,000816. I spilleren besto 531 forløp ved hvert av 30, 48, 60 og 120 Hz. Største glidning var 0,04206 avrundet opp, mot grensen 0,06. Andre differanse over fire bilder ved 48 Hz var 0,23937 avrundet opp, mot grensen 0,30. En separat serie med 3 768 avbrudd ga inntil 0,04347 i glidning. Dette er simulert tid. Profilens lyse munnkant og uttrykket rett forfra bør ses på telefon.

## Avgrensning

- Bruk dagsaktuell hovedgren, ikke det eldre utkastet i #84.
- Kontroller GLB, rapport og spiller sammen. Se særlig etter kjeve ved avbrudd, profil ved gange, tenner og nakke bakfra.
- Behold tersklene for ledd, midtpunkt og filbudsjett. Ingen registrering av de to andre variantene før avvikene er forklart og rettet.
- En registrert prøve gir ingen tillatelse til nye ressurser. Sjekk nøyaktig versjon og innhold i Asset Pipeline før arbeid med avledede ressurser. Før en bestilling må omfang og pris avklares separat.

## Historikk · Bevegelse 3 og 4

29. desember 2026. [Første utgave i Playground](../../docs/development-center/#playground/drake-adult-base@1). Bevegelse 4 er den første registrerte versjonen. Forrige visningsfil ligger fortsatt i sammenligningen. Eiersvaret følger registerversjonen og hele filavtrykket.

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

For Bevegelse 5 ligger byggeoppskrift og kontroll i den private riggmappen for drake-amber-5. For Bevegelse 4 gjelder følgende. Behold Tripo-kildene og den opprinnelige rapporten privat. Den gule leveransen heter amber. Bruk en egen registreringskopi med variant base og filnavn drake-adult-base.glb i rapporten. GLB-en er byteidentisk. Begge rapporter og oppskriften er bevart. Kildeavtrykket i registeret viser formen før rigging. Den eldre grenen med kandidat 4 skal ikke flettes inn.

Kjør fra prosjektroten med en privat mappe som inneholder registreringskopien og rapporten, og en egen sti til den eldre prøven.

```sh
(cd production && npm run assets -- "$RIG_DIR" && npm run check)
DRAKE_GLB="$RIG_DIR/drake-adult-base.glb" node --test qa/drake-player.test.mjs qa/drake-delivery.test.mjs
DRAKE_GLB="$PREVIOUS_GLB" node --test qa/drake-player.test.mjs
```

## Frem til 100 prosent

1. Se på voksen i Studio, sammenlign 5 og 4 og gi et eget svar i Playground. Sjekk svaret og avtrykket før andre ressurser bygges. Ingen godkjenning flyttes fra en eldre prøve.
2. Kontroller egne referanser, Tripo-kilder og rigg for Baby og Young. Hver bestilling trenger avklart pris og eget klarsignal. Hold proporsjoner og fotkontakt aldersspesifikke.
3. Voksen har elleve bevegelser. Lag elleve til hver av de to yngre aldrene og kontroller dem på deres egen rigg.
4. Bygg ut fra 17 til 72 grunnformer, tilpass alle 72 på begge yngre kropper og kontroller seks nye spesialdeler. Skill fem ansiktsdeler fra de seks ekstra formene.
5. Prøv materialer, mønstre, skjell, kropp, utstyr og effekter i Dragon Creator. Mål de tyngste kombinasjonene, integrasjonen og fullt sett på fysisk mobil. Ikke gi sluttpoeng for én enkelt voksenmodell.

Etter registrering gir mimikk i viseren og vektbærende bevegelse begge delmål for uttrykk. De øvrige delmålene er uendret. Ingen fysisk telefonmåling, ingen ny bestilling og ingen endring av spillet.

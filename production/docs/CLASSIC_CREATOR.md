# Classic 2.12, 2.13 og Elementer 1.0

Visningen er tilgjengelig i [Dev Studio](DEVELOPMENT_CENTER.md) under Classic. Du kan også lage en privat, frittstående prøve på Classic v8. Bygg den fra `production` med kontrollert GLB og rapport i samme mappe. Den ferdige HTML-filen inneholder hele modellen og skal holdes privat.

```sh
npm run assets -- <mappe>
npm run playground -- <mappe> private/Classic-2.13.html --creator classic=Classic
```

Åpne i en nettleser med WebGL 2. Spilleren og lagringsfilene til spillet er uberørt. Playground uten flagg og [kampviseren](COMBAT_MOTION.md) med `--duel` er uendret.

## Slik ser du forskjellen

1. Velg **Ild**. Bytt horn og nakkekam hver for seg. Se mot hornfestet mens du drar rundt hodet. Velg ryggkam for å se ned mellom vingene. **Hel figur** gir tilbake det vanlige kameraet.
2. Velg **Hale** i kameraraden, så **Hale** i verktøyene. Sammenlign bar spiss, finne, blad og flamme. Varier størrelse og bevegelse. Ild har egne valg for glød og partikler.
3. Prøv **Nederlag** og **Reis opp**. Under **Bevegelse** kan du stoppe og dra i tidslinjen. Sammenlign Dash og skade ved lav og høy kraft. Velg lufta etter valg av handling for å se samme forløp fra sveving.
4. Velg **3 mot 3**. Alle seks bærer samme utkast. Den midterste til venstre følger handlingen. De andre fem hviler med forskjellig fase. Det er en lesbarhetsprøve uten spillregler og livsfelt.
5. **Oppskrift** lagrer ett utkast lokalt. Bruk JSON for varig kopi eller flytting mellom enheter. Lokale filer kan mangle tilgang til nettleserlagring. Ugyldig fil beholder nåværende utkast.

## Elementprøver

I Dev Studio har Elementer egen arbeidskopi og egen lagringsplass. Prøv ren Ild med originalpalett, Damp med nye horn, ryggventiler, levende dampskyer og haleskål, eller Ild + Damp med mørke skjell, ravgule vingefelt, ildhale og damp fra ryggen. Samme private v8, rigg og animasjon. Skyene reagerer på bevegelse og treff og forsvinner ved nederlag. De er geometriske partikler i én ekstra tegneoperasjon per synlig dampdrage. Ingen ny GLB. Sammenlign med [formskissene](ELEMENTS.md) som veiledning til fremtidige arter.

## For Species Creator

[Oppskriften](../apps/playground/recipe.ts) skiller designerens valg fra posering og avspilling. Én versjonert oppskrift kan senere knyttes til en navngitt art. Her lages bare utkast. Katalog, arv, spillerutstyr og godkjenning av andre arter er egne beslutninger.

| Valg | Muligheter | Hva som skjer |
| --- | --- | --- |
| coat | fire, tide, grove, steam, fire-steam | Fargestudie på den eksisterende teksturen. Masker for iris og vinger. |
| horns | fire, tide, grove, steam | Originale horn eller tre erstatninger på hodet. Originalspissene trekkes inn under festene. |
| neck | fire, tide, grove, steam | Original eller kam bak de faste kinnskjellene. |
| back | none, fire, tide, grove, steam | Valgfri ryggkam med vekter fra ryggens hud. |
| tail | fire, tide, grove, steam, bare | Volumetrisk form med egen shader, finne, blad, dampskål eller lukket spiss. |
| size, motion, intensity, particles | 0,55–1,40 i størrelse, ellers 0–1 | Tallet 1 gir normal størrelse. De to siste påvirker ild og damp. |

Det gir 400 kombinasjoner av deler og 2 000 med palettene, inkludert de opprinnelige 432. Dette er designrommet for én kropp. Hvert sammenstilt uttrykk må vurderes visuelt før bruk. Fargeforhåndsvisningen erstatter ikke en egen materialjobb. Vingebytte, drakter og andre kroppsformer er utenfor prøven.

## Monteringen

Byggeren kontrollerer SHA-256 i modellregisteret for `classic-adult-base@8`. [Visningskopien](../apps/playground/specimen.ts) har eget skjelett, geometri og materiale. Teksturen kan deles. Ingen skriving til GLB eller register. En ny grunnmodell trenger egne festemål, kontroll av deformasjon og gjeldende eiersvar før gjenbruk.

Den gamle flammen henger sammen med halen i samme hud. [Halefestet](../apps/playground/tail.ts) fjerner 774 flater fra indekslisten i kopien og former en avrundet avslutning av 60 trekanter. Tolv kanter, med doble punkter ved UV-sømmer, følger huden. Halebeinet bærer festet. Selve ilden og røyken stiger opp selv når kroppen ruller. Finne og blad henger ned ved fall.

[Bevegelsesverdiene](../apps/playground/living.ts) har samme tidsgrunnlag som slag og fall i 2.11c. Angrepskraft, fart, skade, liv i effekten og tid siden slukking er uavhengige. Det går an å spole bakover uten gammel røyk. Etter fallet går de siste tungene ut på 0,24 s. Resten forsvinner innen ytterligere 1,27 s. Kropp og skygge blir igjen. Oppreisning er foreløpig et tidsstyrt baklengs fall fra bakken, med ny tenning. Bare ild har egne gnister og røyk.

## Kontroller og begrensninger

- Agentene ornaments og alive lagde delene og flammen. artcritic sammenlignet med konseptarket og forrige visning og lette etter løse deler, gjenstående lys og problemer ved små utsnitt. Se vurderingen av levert revisjon i pull requesten.
- Første naturkam traff vingen ved nysgjerrighet. Etter innflytting var det ingen kryss mellom testede deler og vingeflater i 5 208 kontroller. Den første finnen lignet blad. Bredere base og bakoverbøyde fliker skiller formene.
- Første kamera kuttet 25 av 88 helfigurer. Andre forsøk hadde en stor flamme inn i bakre rad ved Dash. Tredje viste hele figuren i alle 264 prøver, og seks separate silhuetter i 36 lagbilder. Ingen sprekker ved halekanten i 1 474 poseringer.
- Mesa med seks ildutkast brukte 24 tegnekall og 78 384 trekanter. Etter slukking var tallene 22 og 77 384. Dette måler scenen, ikke bildefrekvens på telefon. Test på fysisk iPhone og sjekk rotering, lokal filåpning, kontrast og ytelse. 2K-modellen ligger fortsatt over de foreløpige målene.

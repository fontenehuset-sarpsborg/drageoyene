# Dev Studio på mobil

Hjem viser én leveranse og samlet fremdrift. Hele arkitekturoversikten åpnes fra Pipeline i bunnmenyen. Arbeidet med modeller skjer i egne leveranser. Versjonsfakta kobles til Studio ved kontrollert integrasjon som beskrevet i production/docs/SMART_SYNC.md.

1. En registrert modell har id, versjon, alder og filavtrykk fra produksjonsregisteret. Nye visningsprøver må kunne spores til en levert fil. En skisse, et dokument eller en gren endrer aldri aktiv modell.
2. Vis bare den faktiske revisjonen som ny. En fremvist fil, en fullført kontroll, en AI-vurdering og et signert eiersvar er fire separate hendelser. Nye enheter skal ikke sende hele historikken til vurdering.
3. Bruk en tom testprofil, kontroller identifikator og faktiske filbytes ved gjenåpning. Test tapsfri navigasjon og behold gamle dyplenker. Bruk kopier av data og sperr ekte varsler.

## Regler fra runde 1, 30. desember 2026

- Et kort i Pipeline viser bilde, navn, prosent, én statuslinje og aldre. Prosent betyr steg fullført, ikke kvalitet eller godkjenning. Antall deler og farger står under «Innhold» på dragens side.
- Lys himmel er standard bak alle drager. «Mørk» huskes på enheten. Hele dragen er i bildet fra start og gjennom hele bevegelsen.
- «Delt» vises bare når det er kontrollert de siste fem minuttene. Ellers står det når det sist ble sjekket, hva som venter, eller hvorfor det stoppet.
- En lenke til noe som ikke er hentet, viser «Henter modellen …» og åpner den når den kommer.
- Etter 15 sekunder sier siden at det tar lengre tid enn vanlig. Mangler en fil, sier den det med én gang. Begge har «Prøv igjen».

## Integrasjon etter neste modellslipp

Modellchatten leverer egne data til sin egen mappe. Studio-ansvarlig kontrollerer størrelse og SHA-256 mot levert privat fil på standardgrenen, leser klipp og prøver den ved riktig alder. Se [kontroll og format for synk](../production/docs/SMART_SYNC.md). Registrerte filer hentes fra produksjonsregisteret. Versjonsfakta om leverte visninger samles i `docs/development-center/pipeline/revisions.json`. Ny fil får ny revisjon. Behold eldre rader og lås gamle lenker. Ikke gjenbruk et versjonsnummer med nye bytes. Samme alder, versjonsnummer og filavtrykk bindes til den viste revisjonen. For Creator må også den faktiske modellpakken være kontrollert før den tilbys. Ingen annen chat trenger å endre kortene eller bygge Studio.

- Hjem viser den nyeste tilgjengelige leveransen med en kort endringsbeskrivelse. Samme dato sorteres stabilt. Et bilde fra stilarket er merket. Ved visning av en bekreftet enkeltmodell kan ett lite miniatyrbilde beholdes per filavtrykk i fanen, høyst tolv. Ingen privat forhåndsvisning publiseres.
- Pipeline og Hjem bruker samme visningsdata. Bare Pipeline bygger arkitekturkort. På Hjem telles leverte aldersvisninger på tvers av arkitekturplanen uten historiske modeller og rene referanser. Tallene for grunnformer kommer fra produksjonsopptellingen i milestones. Ekstra former har egne del-ID-er. Animasjoner telles per alder. Ti delte effekter er unike valg i creator-bridge/effect.mjs uten nullvalget. Materialer, teksturer og kontrollpunkter telles hver for seg. Ukjente tall forblir ukjente.
- Åpne versjoner, konkrete referansefiler og svar kommer fra registeret, leverte visninger og privat arbeidsområde. Hendelser får en identitet i inbox.mjs. Den lagrede leststatusen er en egen post per hendelse i det eksisterende arbeidsområdet. Første oversikt på enheten er utgangspunktet for nye merker. Det påvirker ingen eieravgjørelser. Privat status er ukjent ved frakobling.
- Mine drager, notater og svar, stilark, spillplan, elementer, deling og arkiv ligger under Mer. Kontor, AI-kø, metoder, logger, verktøy og lesende avstemming er samlet for agenter. Gamle lenker til Factory, Playground, godkjenninger og laboratorier finnes fortsatt. Quick Fight, tidligere Classic-visninger og gamle arter ligger i arkivflyten. Selve spillet og de aktive modellene er urørt.
- Sjøkrone og Coilback ligger i historikken med egne filavtrykk per alder. Sjekk begge gamle lenker ved neste Serpent-leveranse. Ingen automatisk henting eller testpåminnelse for disse. Modellansvarlig beholder produksjonsstandarden.

## Kontroll 29. desember 2026

Kun isolerte profiler og kopier. Prøv overgang fra eldre profil, uåpnet prøve, feil fil, forsinket visning, lesing etter første tegning, ulest uten nett og andre enhet. Eiersvaret skal fortsatt stå åpent. Kjør gjerne samtidig automatisk og manuell synk med et forsinket katalogsvar. Den gamle oversikten kunne tidligere skjule en levering i denne situasjonen. Dette er med i smart-sync-mobile.cjs.

I programvarerendring med Havbris Adult ved 390 × 844 og Kun ved behov var kald/varm tid til første 3D-bilde 14 552/4 914 ms i Chromium og 4 673/2 691 ms i WebKit. Én henting på 1 993 532 byte kald og null varm. Ved 20 raske aldersbytter gikk Chromium fra 14 hentinger på 24 119 368 byte til 2 på 3 445 624 byte. Etter opprydding i Chromium gikk JavaScript-minnet fra 6 439 384 til 6 610 480 byte. Samme 803 DOM-noder og 89 lyttere. Én aktiv WebGL-kontekst, ingen synlig feil modell eller udekket visningsfelt under byttene i de to nettleserne. Illustrasjonen kan komme etter første lastetekst ved kald åpning. Målingene varierte mye med samtidige tester på Linux. De sier lite om reell tid eller GPU-minne på telefonen.

Fysisk iPhone, tastatur med faktisk skjermutskjæring og gjenåpning etter at iOS har kastet fanen gjenstår. WebKit i Playwright sperret også lokal lesing av en ny Blob med setOffline. Derfor ble nettbrudd kontrollert ved å blokkere HTTP og sende frakoblingshendelse. Ingen bakgrunnshenting loves i en lukket app. Sjekk at mobilprøver ikke gjentas når en gyldig måling allerede finnes.

# Game Dev 2.2

Eierens [faste fullmakt](../../AGENTS.md) gjelder for Claude og ChatGPT. Vanlig utvikling, vurdering og sammenslåing går videre i den aktive økten. GitHub starter ingen ny AI-økt av seg selv.

## Eierens godkjenningspunkt for assets

Før en asset brukes som grunnlag for andre assets, les den nøyaktige versjonen i Asset Pipeline og kontroller et ekte, gjeldende eiersvar. Teknisk kontroll og AI-vurdering er nok til å iterere på samme asset, ikke til å bygge videre på den i andre assets. Ved ny versjon eller endret innhold må grunnlaget godkjennes på nytt. Portalen viser «Venter på deg» når AI har kontrollert men eieren ikke har godkjent. En uavhengig oppgave kan fortsette uten å vente.

## Fra oppgave til neste oppgave

1. Les NOW.md og sjekk om eieren allerede har gitt en føring. Arbeid på en egen gren fra oppdatert main. Bevar originalene.
2. Kjør [relevante tester](TESTING.md). En annen agent skal forsøke å finne feil i akkurat det som skal leveres. Ved visuelt arbeid skal kontrolløren se originalen, konseptarket og faktisk resultat i sammenlignbare utsnitt, også i bevegelse. Mål en konkret forbedring. Si hva som gjenstår.
3. Logg forsøk, resultat, kontrollør og bevis. Etter tredje mislykkede forsøk på samme problem, før årsak og hva som må endres før neste forsøk i NOW.md. La en tidligere brukbar versjon være i fred. Gå videre med en uavhengig oppgave. Ikke nullstill tellingen ved ny chat.
4. For en endring som kan leveres, oppgi hva kontrolløren godkjente, revisjonen og testene i pull requesten. En godkjent verktøyendring betyr ikke at hele modellen eller fasen er godkjent. Rett feil og innhent ny kontroll etter hver kodeendring.
5. Bekreft at riktig gren bygger på dagens main, at siste commit er vurdert, at alle relevante kontroller er grønne og at ingen har bedt om endringer. Slå sammen med forventet SHA og kontroller resultatet på main. Oppdater overleveringen og gå videre. Respekter GitHubs regler og eierens unntak i AGENTS.md.

## To måter å slå sammen på

**Felles GitHub-konto.** La en separat agent lese og prøve arbeidet. Den ansvarlige agenten dokumenterer vurderingen i pull requesten og utfører selv steg 5 med GitHub-tilkoblingen. Ingen skal godkjenne sin egen pull request som en annen person. Denne veien gjelder også når arbeidet faller utenfor den automatiske filkontrollen, men er innenfor fullmakten.

**To betrodde GitHub-kontoer.** Når en annen konto har godkjent siste commit på GitHub, kan agenten legge én egen linje i beskrivelsen med `<!-- ai-reviewed:SHA -->`. Erstatt SHA med alle 40 tegn fra siste commit. Legg inn linjen etter vurderingen. Endring av beskrivelsen, overgang fra utkast eller en fullført test starter kontrollen. Markøren alene gir ingen godkjenning.

Arbeidsflyten [approved.yml](../../.github/workflows/approved.yml) kjører kontrollkoden fra hovedgrenen. Den sjekker åpne, konfliktfrie endringer fra interne `claude/`- og `codex/`-grener, omfang, uavhengig GitHub-vurdering, gren, commit, riktig pull request og tester. Den tillater bare avgrensede produksjons- og portalendringer. Ved tvil lar den endringen stå åpen. Se [koden](../tools/integrate.mjs) og [grensetilfellene](../test/integrate.test.mjs).

## Modellregister

Bruk `npm run review -- <vurdering.json> <modell.glb>` fra production. Rapporten må ligge ved siden av modellen med samme navn og endelsen `.report.json`. Kjør først med `--manifest <kopi.json>` for en prøve. Kontroller endringen i data/assets.json etterpå. Kun offentlig, kortfattet faglig informasjon hører hjemme i registeret. Originaler, egne testbilder og eierens svar forblir private.

| Felt i vurdering.json | Innhold |
| --- | --- |
| key, sha256 | Modellens id fulgt av @ og versjonsnummer, og SHA-256 for den nøyaktige GLB-filen |
| author, reviewer | To ulike roller som faktisk utførte og kontrollerte arbeidet |
| technical, visual | To boolske verdier for teknisk og visuell kontroll |
| attempts | Heltall fra 1 til 3 |
| status | approved når begge kontroller består, parked ved en eller flere mangler etter tre forsøk |
| reason, evidence | Kort begrunnelse og etterprøvbar måling eller sammenligning, høyst 300 tegn hver |

Verktøyet sjekker fil, format, rapport og register. En ugyldig fil skal ikke registreres. Før i så fall parkeringen i NOW.md. Et eksisterende vedtak kan ikke overskrives av kommandoen. Neste modellversjon får en egen vurdering. Portalen viser eierens egne svar først og skiller dem fra AI-vurderinger.

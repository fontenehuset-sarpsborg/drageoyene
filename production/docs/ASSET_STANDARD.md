# Standard for dragefiler

Kontrolleres av `npm run assets -- <mappe>`. Hver regel under har sin egen test. **Feil** stopper filen. **Advarsler** er foreløpige grenser som skal settes på nytt når eierens telefon er målt.

## Fil og rom

| Tema | Regel | Kontroll |
| --- | --- | --- |
| Format | Én GLB med alt inni. Ingen Meshopt eller KTX2 ennå, fordi portalen ikke kan vise det. | Feil ved løse bilder og ved utvidelser |
| Mål | En voksen drage er 6 enheter lang. Andre stadier har egen lengde i landemerkefilen. Ekte størrelse i spillet settes i data. | Feil ved mer enn 0,5 fra oppgitt lengde |
| Retning | I filen: +X mot snuten, +Y opp, +Z mot dragens høyre. | Feil hvis under 85 % av beina ligger inni kroppen |
| Nullpunkt | På bakken, midt under dragen. | Feil hvis føttene ikke står på 0, eller dragen ikke er midtstilt |
| Skall | Ett tett skall per del. | Feil ved åpne kanter eller punkter uten bein, fra riggrapporten |

glTF anbefaler +Z framover. Vi bruker +X fordi alle eksisterende modeller, skulpturer og prototypen gjør det.

## Skjelett

- Bein har faste navn per familie, se `src/dragons/families.ts`. Venstre og høyre heter `.L` og `.R`.
- Three.js fjerner punktum i navn når filen lastes. Bruk `loadedName()`.
- Høyst fire bein påvirker hvert punkt.
- En familie består av moduler. En arkitektur uten vinger skriver `"without": ["wings"]`, og kontrollen krever da verken vingebein eller vingeslag.
- Ny riggfamilie: legg den til som `planned`, bevis den på én ekte modell, og sett den så til `proven`. Kontrollen avviser familier som ikke er bevist.

### Bærende vingearmer

I `biped-wingarm` hviler dragen på to bakbein og begge vingehendene. Vingearmene er derfor del av den faste kroppen. De kan ikke velges bort med `without`. En eksport skal ha ledd fra skulder gjennom håndledd på begge sider og to vingefingre per side. Kjeven er påkrevd, også når rapporten ikke oppgir valgfrie moduler. Se [navn og klipp](../src/dragons/families.ts).

Prøv begge håndledd og haser i gange, sats og landing. Bruk gangfarten for den aktuelle kroppen. Mål også endring i bevegelsesretning over klippskjøter. Kontroller plassering per alder før nye deler settes på. Ekstra mellomledd for bein, hale og vingeduk er tillatt. Antall ledd og avstand fra håndledd til håndflate kan variere.

Tre aldersmodeller av Wyvern bestod filkontrollen med 25 felles ledd, fem festepunkter og åtte enkeltklipp. Sammendraget er valgfritt. Dette viser at familien fungerer for kontroll av eksportene. Visuell vurdering og telefonmåling følger hver modell for seg.

### Bevegelig underkjeve

En riggrapport med `"modules": ["jaw"]` ber om en ekstra kontroll. Eldre filer kan fremdeles ha fast kjeve. Listen kan bare inneholde kjente, valgfrie moduler, hver én gang.

- Skjelettet må ha ett bein kalt `jaw` rett under `head`. Minst ett punkt på overflaten skal ha positiv vekt på dette beinet.
- `bite` må ha et rotasjonsspor på selve kjevebeinet. Minst to nøkkelbilder skal vise forskjellig orientering. To fortegn for samme rotasjon teller som én orientering.
- Bruk innebygde, tette data for ledd, vekter og rotasjoner. Kontrollen leser ledd og vekter fra `JOINTS_0` og `WEIGHTS_0`, og rotasjoner som flyttall. Sjekk i tillegg at munnen faktisk åpner seg og lukkes ved treff. Inspiser haken, leppene og munnhulen fra begge sider og forfra.

`data/rigs/classic-25.json` har egne mål for kjeveleddet i Blender. De brukes på en modell med delt munnlinje og ferdig munnhule, etter at den vanlige kroppsriggen er laget. Bruk kroppens opprinnelige landemerkefil til `rig.py`.

## Festepunkter

| Navn | Bruk |
| --- | --- |
| `socket.mouth` | Pust, prosjektiler og bitt |
| `socket.crown` | Horn, kroner og hodeutstyr |
| `socket.hit` | Der angrep treffer |
| `socket.back` | Ryggdeler og effekter |
| `socket.tailtip` | Flamme, finne og haleangrep |

Yttergrenser regnes ut av bevegelsene når filen lastes, fordi vingene går langt utenfor hvilestillingen. Kollisjonsformer og kameraankre legges til når kampprøven i fase 3 viser hva som trengs.

## Bevegelser

- Navnene er små engelske ord: `idle`, `walk`, `bite`, `flap`. Andre klipp avhenger av kroppen. Skill mellom klipp i filen og lag i viseren.
- Bevegelser står på stedet. Spillet flytter dragen med `walkSpeed` fra manifestet, så føttene ikke glir.
- Et klipp starter på tid 0. Et klipp som gjentas, har samme første og siste stilling.
- GLB og riggrapport må ha samme klipp, hvert navn bare én gang i modellen. Lengden kan avvike med høyst ett millisekund ved avrunding. Manglende eller feil klipp stopper registreringen.
- Ingen del skal synke mer enn 0,12 enheter under bakken. Det gir en advarsel.
- Classic v8 har `takeoff`, `hover`, `flight`, `glide` og `landing`. Høyden ligger i filen. [Flystyringen](ANIMATIONS.md) krever hvile, avgang, svev og landing for overganger i lufta. Drager uten flyging beholder sine egne klipp.
- Angrep har `hitAt`, andelen av klippet der treffet skjer.

## Foreløpige grenser

| | Grense | Prøvene | Grunnlag |
| --- | --- | --- | --- |
| Trekanter | 25 000 | 19 600 til 20 000 | Prototypens kampmodeller hadde 25 000 til 31 000 |
| Tegnekall | 3 | 1 | Kropp, vinger og én del til |
| Tekstur | 1024 piksler | 1024 | Rundt 5 MB grafikkminne mot 21 MB ved 2048, regnet ut |
| Filstørrelse | 2 MB | 1,1 MB | Rundt 0,87 MB er form og vekter. Bare 0,15 MB er tekstur |

Tegnekall gjelder én drage uten skygge. LOD og teksturkomprimering tas inn hvis målingen viser at det trengs.

## Teksturer

- Ett sett UV-koordinater per del, uten speiling på merker som skal være ulike.
- Én fargetekstur. Ingen malte skarpe skygger, for de blir feil når dragen snur seg.
- Matt overflate: metall 0, ruhet 0,8. Metall over 0 er en feil.
- **Kommer:** en maske med fire områder (kropp, buk, aksent og detaljer), så en drakt kan byttes uten å farge buken.

## Opphav og versjon

- I arbeidsmappen får modellen, rapporten og posebildene samme ID med arkitektur, stadium og variant. `classic-adult-base.glb` og `classic-baby-base.glb` kan ligge sammen. Eksporter en ny revisjon av samme ID til en ny mappe.
- Playground leser gangfarten fra rapporten ved siden av hver modell. Den kan fortsatt lese eldre filpar som `classic.glb` og `classic.report.json`. Velg bestemte former med `npm run playground -- private/rigged private/playground.html classic-adult-base=Voksen classic-baby-base=Baby`.
- I arkivet heter filen fingeravtrykket sitt. Verktøyet legger til nye versjoner i manifestet og rører aldri en linje som finnes.
- Manifestet peker på modellen den er laget av, hvor den kom fra og hvilke rettigheter som gjelder.
- En ny eksport starter som `draft`. Et statusfelt alene gir ingen godkjenning. En AI-vurdering gjelder bare den kontrollerte versjonen og filens fingeravtrykk. Eierens private vurdering har forrang. Se `AUTOMATION.md`.

## Strekk

Rapporten fra riggverktøyet teller kanter som strekkes til mer enn dobbel lengde. Det er et varsel om hvor man skal se, ikke en dom. Se alltid på bildene.

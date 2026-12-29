# Classic · former i tre aldre

Kall `installAges()` én gang ved oppstart av Dragon Creator. Returverdien avregistrerer modulen. `growth` versjon 1 godtar de tre kjente originalfilene. Tidligere valg står i samme rekkefølge, slik at gamle oppskrifter kan åpnes igjen. Voksen med deler har sin egen adapter. Mech inngår ikke.

Åpne hele Classic-pakken for å bruke alle valgene. Byggeren bekrefter filavtrykket for `adult-parts.glb` før den deler referansen med modulen. Ved åpning av én eldre modell alene fungerer de tidligere formene, vingene, føttene og særdelene fortsatt. En melding forklarer når et valg trenger pakken.

| Gruppe | 12 bibliotekformer per gruppe | Særdel | Tidligere valg |
| --- | --- | --- | --- |
| Horn | Originalt gevir og elleve hornpar med tilpasset rot og ring | Delt pannebue | Hornbue, Spir |
| Manke | Atten lokker med egne festepunkter ved nakke og kinn | Dobbel nakkeflette | Fjærkrone, Vindstrøk |
| Rygg | Seks midtplater og fire sideplater på hver side | Skuldervifte | Fjellkam, Seil |
| Halespiss | Formene følger halens lokale retning. På voksen byttes flammen ut ved den opprinnelige skjøten | Todelt halekrone | Blad, Todelt vifte |
| Vinger | Vingeprofilen tilpasses alderen fra håndledd til lengste finger | Fjæret vingetupp | Kort sigd, Vifte |
| Føtter | Fire poter med egne mål foran og bak | Bred potekam | Brede poter, Lange klør |

Per alder er det 72 bibliotekformer og seks særvalg. De eldre valgene, `original` og bryteren for hornringer teller utenom. Bibliotekvalgene bruker `lib-` foran ID-en fra voksenbiblioteket. Klassisk vinge og fot bruker et lite positivt utslag for størrelse for å skille dem fra den bare modellen.

Ved hver endring gjenoppretter viseren de underliggende formene. Påbygg følger de fire leddvektene til nærmeste festepunkt, deler ett materiale og kan også vises uten farger. Manken følger festene uten egen svai. Valget `original` i alle felt med ringen avslått gjenoppretter alle kroppspunkter, normaler og trekanter. Endringene gjelder kun den aktive kopien i viseren. Ingen GLB-filer skrives.

## Kontroll

Kjør fra `production` med Node 24 og de fire private GLB-filene i samme mappe.

```sh
node --test apps/age-parts/age-parts.test.mjs
node apps/age-parts/verify.mjs /sti/til/models
```

Kontrollen sammenligner posisjonene for alle valg i hver gruppe, slik at et fargebytte alene ikke teller som en ny form. Den prøver alle 64 kombinasjonene av tidligere valg med ring, 15 komplette sett og det tyngste settet. For hver alder måles festene i tre posisjoner gjennom hvert av elleve klipp, totalt 528 posisjoner. Kontrollen oppdager ikke alle mulige sammenstøt. Se særlig overgangen fra manke til horn, vingene mot ryggen under slag og kontakt med gulvet når dragen går.

| Modell | Original | Maks. ekstra med tidligere valg | Maks. ekstra med hele biblioteket | Øvre grense for vist modell |
| --- | ---: | ---: | ---: | ---: |
| Baby | 14 600 | 1 580 | 10 280 | 24 880 |
| Ung | 13 450 | 1 780 | 10 280 | 23 730 |
| Voksen | 12 776 | 1 580 | 10 280 | 23 056 |

Tallene gjelder trekanter. Grensen på 2 200 ekstra for de eldre valgene beholdes i testen. Samlet grense er 25 000 trekanter og ett ekstra tegnekall for aldersdelene. For voksen er totalen konservativ fordi de 774 flatene til flammen skjules ved bytte av halespiss. Ytelse på fysisk mobil i resten av spillet må måles separat.

# Classic · former i tre aldre

Kall `installAges()` én gang ved oppstart av Dragon Creator. Returverdien avregistrerer modulen. `growth` versjon 1 gjelder bare de tre kjente originalfilene med riktig filavtrykk. Voksen med deler har sine egne biblioteker. Mech inngår ikke.

| Gruppe | Original og to valg | Hvordan det virker |
| --- | --- | --- |
| Horn | Hornbue, Spir | Former om begge eksisterende horn. En egen bryter legger ringer rundt valgt form. |
| Manke | Fjærkrone, Vindstrøk | Seks faste lokker som følger hodet. |
| Rygg | Fjellkam, Seil | Tre plater på baby, fem på ung og voksen. |
| Halespiss | Blad, Vifte | Ny spiss på baby og ung. Den voksne beholder flammen og endrer formen på den. |
| Vinger | Sigd, Vifte | Former om den ytterste delen av de eksisterende vingene. |
| Føtter | Brede poter, Lange klør | Former om de eksisterende tærne på alle fire bein. |

Verdien `original` og avslått ring gir originalmodellen. Viseren gjenoppretter de underliggende formene før hver endring. De nye delene bruker samme ledd og vekter som nærmeste punkt på modellen. De har én felles overflate og følger også valget om å vise modellen uten farger. De tolv variantene per gruppe på voksen med deler følger ikke automatisk med. Lokker har ingen egen svai i denne prøven.

## Kontroll

Kjør fra `production` med Node 24 og de tre private GLB-filene lokalt.

```sh
node --test apps/age-parts/*.test.mjs
node apps/age-parts/verify.mjs /sti/til/models
```

Siste kommando sjekker filavtrykk, hver form separat, to kombinasjoner på hver drage, ring av og på, flatene på kroppen, fester i hvert klipp og nullstilling. Ingen modellfiler lagres. Kontrollen av fester måler avstand til samme punkt på huden gjennom bevegelsen. Den oppdager ikke alle mulige sammenstøt. Se særlig overgangen fra manke til horn, vingene mot ryggen under slag og kontakt med gulvet når dragen går.

Målt uten skygger i Chromium med ett eksemplar. Nytt påbygg har en intern grense på 2 200 trekanter og ett ekstra tegnekall.

| Modell | Original | Hornbue med alle grupper | Spir med alle grupper |
| --- | ---: | ---: | ---: |
| Baby | 14 600 | 16 080 | 16 180 |
| Ung | 13 450 | 15 130 | 15 230 |
| Voksen | 12 776 | 14 356 | 14 356 |

Originalene brukte ett tegnekall, de seks kombinasjonene brukte to hver. Ytelse på fysisk telefon og kombinasjon med resten av spillet må måles separat.

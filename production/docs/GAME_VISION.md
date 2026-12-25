# Spillet

Spilleren finner, avler og steller navngitte drager på en øy, og tar dem med på eventyr og i kamp. Hver drage skal kunne kjennes igjen på silhuetten, måten den beveger seg på og hva den gjør.

## Krav

Alle er **bestemt** av eieren 25. desember 2026.

- Gratis og rettferdig. Ingen kjøp av fordeler, mikrotransaksjoner, lootbokser eller energi.
- Lang progresjon med utfordringer som betyr noe.
- Utseende, personlighet, bevegelse og kampegenskaper henger sammen.
- Sjeldenhet merkes i identitet, egenskaper og visuell kvalitet, ikke bare i høyere tall.
- Avl er spennende og bygger på et gjennomtenkt genetisk system.
- Dragene er navngitte og definerte. Aldri uendelige tilfeldige kombinasjoner.
- Egg viser element og mulige utfall. De trenger ikke avsløre arkitekturen.
- Baby, ungdrage og voksen er gjennomtenkte stadier.
- Mobil først. Ekte 3D, med styrt 2.5D der det passer.
- Spillet er på engelsk.
- Målet på sikt er over 1000 drager. Kvalitet går foran antall.

## Der prototypen bryter kravene

Dette skal ikke følge med videre. **Sett** i prototypen:

| Krav | Prototypen |
| --- | --- |
| Navngitte drager | «Wild»-avl trekker sjeldenhet, mutasjon og farge tilfeldig (`startWild` i `docs/game.mjs`). |
| Ingen lootbokser | Samme sted: en oddstabell med garanti etter 20 forsøk (`guaranteeAt`). Den er gratis, men virker som et lotteri. |
| Sjeldenhet er mer enn tall | Grunnstyrken går fra 103 til 255 i artsboka. Arena og Adventure jevner den ut, kampanjen gjør ikke det. |
| Alt henger sammen | 48 av 50 arter deler samme kropp. Personlighet følger individet og påvirker verken bevegelse eller kamp. |
| Egg viser mulige utfall | Hvert par gir alltid nøyaktig ett utfall. |

## Åpne spørsmål til eieren

1. Er 1000+ antall arter, eller arter ganger tre stadier? Planen regner med **arter**, altså opptil 3000 former.
2. Er ventetid i avl og vekst greit, og hvor lenge? Prototypen har inntil 21 døgn på ett steg.
3. Skal et par kunne gi flere mulige arter med synlige sjanser, eller alltid én fast?
4. Skal gamle lagringer kunne tas med til det nye spillet? Forslag: nei. Prototypen blir liggende spillbar.
5. Skal PvP være med i første utgave?

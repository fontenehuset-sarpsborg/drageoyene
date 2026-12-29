# Dev Studio på mobil

Hjem og Pipeline bruker den samme arkitekturoversikten. Arbeidet med modeller skjer i egne leveranser. Versjonsfakta kobles til Studio ved kontrollert integrasjon som beskrevet i production/docs/SMART_SYNC.md.

1. En registrert modell har id, versjon, alder og filavtrykk fra produksjonsregisteret. Nye visningsprøver må kunne spores til en levert fil. En skisse, et dokument eller en gren endrer aldri aktiv modell.
2. Vis bare den faktiske revisjonen som ny. En fremvist fil, en fullført kontroll, en AI-vurdering og et signert eiersvar er fire separate hendelser. Nye enheter skal ikke sende hele historikken til vurdering.
3. Bruk en tom testprofil, kontroller identifikator og faktiske filbytes ved gjenåpning. Test tapsfri navigasjon og behold gamle dyplenker. Bruk kopier av data og sperr ekte varsler.

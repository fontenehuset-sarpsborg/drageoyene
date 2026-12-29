# Fire vinkler i Asset Pipeline

Legg hvert sett i det private arbeidsområdet på standardgrenen. Bruk en ny bokstav for hver ny utgave. Behold tidligere poster og filer. Lever filene før eller i samme commit som posten. Studio leser metadata ved synkronisering og henter bildene først når settet åpnes.

Eksempel på en post i `workspace/version/version-serpent-adult-turn-a.json` (erstatt plassholderne og sett inn de tre andre filene)

```json
{
  "schema": 1, "type": "version", "lab": "assets", "kind": "turnaround",
  "id": "version-serpent-adult-turn-a", "name": "Serpent · Adult",
  "arch": "serpent", "age": "adult", "letter": "A", "stage": "testing",
  "by": "Leverandør", "added": "2026-12-29T12:00:00Z", "updated": "2026-12-29T12:00:00Z",
  "files": [
    {"role":"view","view":"front","name":"front.png","ext":"png","bytes":123,"hash":"sha256"}
  ]
}
```

- Bruk arkitektur og alder fra `production/data/architectures.json`. Mech har bare adult. Navnet er arkitekturen med stor forbokstav, mellomrom, · og Baby, Young eller Adult. Behold Classic · Juvenile for young.
- Bruk `version-<arch>-<age>-turn-<bokstav>` i små bokstaver. Feltet letter er A–Z, deretter AA osv. (opptil tre bokstaver).
- Bruk fire ulike bilder i rekkefølgen front, left, back, right. Hvert bilde ligger i `files/<hash>.<ext>` med SHA-256 i små heksadesimale tegn, heltallig antall byte og png, jpg, jpeg eller webp. Kontroller motiv og retning visuelt i tillegg til filkontrollen.
- Åpne `#pipeline?views=version-serpent-adult-turn-a` etter synkronisering. En vurdering gjelder bare disse fire filene. Bestilling krever eget ja til prisen.

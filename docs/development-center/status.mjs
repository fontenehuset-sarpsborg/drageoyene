// The keys belong to stored workspace records. Translate only what readers see.
export const reviewLabels=Object.freeze({
  ownerwait:['ownerwait','Venter på deg'],
  pending:['review','AI-kontroll'],
  parked:['blocked','Parkert'],
  changes:['blocked','Endring ønsket'],
  approved:['actual','Godkjent'],
  deferred:['planned','Utsatt']
})
export const referenceStatuses=Object.freeze([
  ['New','Ny'],['Reviewed','Vurdert'],['Used','Brukt'],['Archived','Arkivert']
])

// Display names only. Briefs and saved filters continue to use the original
// keys, including user-defined categories that should be shown verbatim.
const references=new Map([
  ['Visual Design','Visuell stil'],['Game Mechanics','Spillmekanikk'],['UI Layout','Skjermoppsett'],
  ['UX / Interaction','Samspill og respons'],['Color Palette','Fargepalett'],['Typography','Typografi'],
  ['Animation','Animasjon'],['Visual Effects','Visuelle effekter'],['Camera & Perspective','Kamera og perspektiv'],
  ['Character Design','Figurdesign'],['Environment Design','Miljødesign'],['Lighting','Lyssetting'],
  ['Game Feel','Spillfølelse'],['Progression','Progresjon'],['Audio','Lyd'],['General Inspiration','Generell inspirasjon']
])
export const referenceName=key=>references.get(key)??key
const models=new Map([
  ['architecture','Dragearkitektur'],['species','Drageart'],['bodypart','Dragedeler'],['evolution','Alderssteg'],
  ['building','Bygninger'],['habitat','Levesteder'],['npc','Spillfigurer (NPC)'],['event','Hendelser'],
  ['landscape','Landskap'],['vegetation','Vegetasjon'],['prop','Rekvisitter'],['egg','Egg'],
  ['animation','Animasjoner'],['other','Annet']
])
export const modelCategory=category=>models.get(category.id)??category.name

// [value, title, explanation, badge]. A successful file check never means
// that someone has seen or approved the model.
export const production=Object.freeze([
  ['imported','Importert','Filen er lagret.','unverified'],
  ['awaiting-validation','Venter på teknisk kontroll','Den tekniske kontrollen er ikke kjørt.','unverified'],
  ['validation-failed','Teknisk kontroll feilet','Kontrollen fant feil i filen.','blocked'],
  ['technically-validated','Teknisk kontroll bestått','Filen er hel. Utseendet må vurderes separat.','review'],
  ['awaiting-review','Klar for visuell vurdering','Klar for at du ser på den.',reviewLabels.ownerwait[0]],
  ['deferred',reviewLabels.deferred[1],'Du har valgt å vente.',reviewLabels.deferred[0]],
  ['changes-requested',reviewLabels.changes[1],'Du har bedt om endringer.',reviewLabels.changes[0]],
  ['owner-approved','Godkjent av deg','Du har godkjent den.','actual'],
  ['game-ready','Klar for spillet','Klar til å bygges inn når spillet åpnes igjen.','actual'],
  ['integrated','I spillet','Den er i spillet.','actual']
])
const entry=id=>production.find(s=>s[0]===id)
export const statusName=id=>entry(id)?.[1]||'Ukjent status'
export const statusKind=id=>entry(id)?.[3]||'unverified'

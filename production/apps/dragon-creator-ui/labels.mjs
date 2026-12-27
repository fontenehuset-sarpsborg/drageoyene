// Every word the owner reads about a control lives here. The controls
// themselves always come from the model's own profile.
export const ages = {
  baby: { name: 'Baby', long: 'Baby' },
  young: { name: 'Ung', long: 'Ung' },
  adult: { name: 'Voksen', long: 'Voksen' },
  'adult-parts': { name: 'Voksen +', long: 'Voksen med deler' },
}
export const parts = [
  { id: 'body', name: 'Hele dragen', short: 'Hele', controls: ['size'] },
  { id: 'muscle', name: 'Muskler', short: 'Muskler', controls: ['muscle'] },
  { id: 'chest', name: 'Bryst', short: 'Bryst', controls: ['chest'] },
  { id: 'wing', name: 'Vinger', short: 'Vinger', controls: ['wingSpan', 'wingFold'] },
  { id: 'horn', name: 'Horn', short: 'Horn', controls: ['hornLength', 'hornWidth'] },
  { id: 'mane', name: 'Manke', short: 'Manke', controls: ['maneLength'] },
  { id: 'ridge', name: 'Rygg', short: 'Rygg', controls: ['ridgeHeight'] },
  { id: 'barb', name: 'Halespiss', short: 'Hale', controls: ['barbLength'] },
]
export const controls = {
  size: { name: 'Størrelse', low: 'Liten', high: 'Stor' },
  muscle: { name: 'Muskler', low: 'Slank', high: 'Sterk' },
  chest: { name: 'Bryst', low: 'Smalt', high: 'Bredt' },
  wingSpan: { name: 'Vingespenn', low: 'Kort', high: 'Langt' },
  wingFold: { name: 'Vingestilling', low: 'Åpen', high: 'Inntil' },
  hornLength: { name: 'Lengde', low: 'Korte', high: 'Lange' },
  hornWidth: { name: 'Spredning', low: 'Tett', high: 'Bredt' },
  maneLength: { name: 'Lengde', low: 'Kort', high: 'Lang' },
  ridgeHeight: { name: 'Høyde', low: 'Lav', high: 'Høy' },
  barbLength: { name: 'Lengde', low: 'Kort', high: 'Lang' },
}
export const clips = {
  idle: 'Hvile',
  walk: 'Gå',
  curious: 'Nysgjerrig',
  startle: 'Skvette',
  bite: 'Bite',
  flap: 'Vingeslag',
  takeoff: 'Ta av',
  hover: 'Sveve',
  flight: 'Fly',
  glide: 'Gli',
  landing: 'Lande',
}
// Take-off ends where landing starts, and the other way round.
export const follows = { takeoff: 'landing', landing: 'takeoff' }

export const partsFor = (profile) =>
  parts
    .map((p) => ({ ...p, controls: p.controls.filter((c) => c === 'size' || profile.controls.includes(c)) }))
    .filter((p) => p.controls.length)
export const partOf = (control) => parts.find((p) => p.controls.includes(control))?.id ?? null

export const percent = (v) => Math.round(v * 100)
export const show = (control, v) => {
  if (control === 'size') return `${Math.round(100 + v * 20)} %`
  const n = percent(v)
  return n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'
}

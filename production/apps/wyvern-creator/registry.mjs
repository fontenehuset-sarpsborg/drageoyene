import { crestNames } from './crest-names.mjs'
import { rackNames } from './rack-names.mjs'
export const fields = ['horn', 'hook', 'tail', 'neck', 'back', 'feet']
export const order = ['horn', 'neck', 'back', 'tail', 'hook', 'feet']
export const catalog = { ...rackNames, ...crestNames }
export const displayNames = {
  horn: 'Horn',
  hook: 'Vingearm',
  tail: 'Halespiss',
  neck: 'Manke',
  back: 'Rygg',
  feet: 'Bakføtter',
}
for (const k of fields)
  if (catalog[k]?.length !== 13 || new Set(catalog[k]).size !== 13) throw Error('Incomplete part list ' + k)

// Stable species identities belong to the book. Anatomy is a rendering
// choice and must never be serialized in a nest, team or adventure save.
import {getLook} from './spec'
import {wyvern} from './wyvern'
import {serpent} from './serpent'

export const bodyPlans=Object.freeze({
  classic:{name:'Classic',fit:null},
  wyvern:{name:'Wyvern',fit:wyvern},
  serpent:{name:'Serpent',fit:serpent}
})
export type BodyPlan=keyof typeof bodyPlans
const families:Readonly<Record<string,BodyPlan>>=Object.freeze({
  hook:'wyvern',
  ribbon:'serpent'
})
export function bodyPlanFor(id:string):BodyPlan{
  getLook(id) // reject unknown pages, including inherited keys
  return Object.hasOwn(families,id)?families[id]:'classic'
}

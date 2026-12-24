// Everything the portal can put on its turntable. No new art lives here:
// every entry calls the same builder that the game and its bakes use.
import * as T from 'three'
import {makeDragon} from '../lab/bloodline/dragon'
import {makeHabitat} from '../world/habitats'
import {lodge} from '../world/lodge'
import {harbour} from '../world/harbour'
import {makeLand} from '../world/terrain'
import {makeVillage} from '../lab/village'
import {makeDen} from '../lab/den'
import {makeIsle} from '../lab/isle'
import {makePerch} from '../lab/perch'
import {makeRing} from '../lab/ring'
import {treasure} from '../lab/treasures'

export type Building={name:string,place:string,levels?:number,make:(level:number)=>T.Object3D}
export const buildings:Record<string,Building>={
  fire:{name:'Ember Den',place:'Starfall Cay',make:()=>makeHabitat('fire')},
  tide:{name:'Tide Hall',place:'Starfall Cay',make:()=>makeHabitat('tide')},
  grove:{name:'Blossom Lodge',place:'Starfall Cay',make:()=>makeHabitat('grove')},
  star:{name:'Moon Spire',place:'Starfall Cay',make:()=>makeHabitat('star')},
  lodge:{name:'Keeper’s Lodge',place:'Starfall Cay',make:lodge},
  harbour:{name:'Harbour',place:'Starfall Cay',make:harbour},
  land:{name:'Starfall Cay',place:'Landskap',make:makeLand},
  mill:{name:'Sungrain Mill',place:'Graphics Lab',levels:3,make:l=>makeVillage('mill',l)},
  tower:{name:'Pearl Observatory',place:'Graphics Lab',levels:3,make:l=>makeVillage('tower',l)},
  den:{name:'Ember Den, lab',place:'Graphics Lab',levels:3,make:l=>makeDen(l)},
  isle:{name:'Sunrise Cay',place:'Landskap',make:()=>makeIsle(true)},
  perch:{name:'Suncrest Landing',place:'Kampområde',make:makePerch},
  ring:{name:'Training Ring',place:'Kampområde',make:makeRing},
  chest:{name:'Treasure Chest',place:'Rekvisitt',make:()=>treasure(false)},
  egg:{name:'Egg Pedestal',place:'Rekvisitt',make:()=>treasure(true)}
}

// Named sockets in the finished rig. Hidden pieces belong to another anatomy.
export const partKinds=['tail','wing','crest','shoulder','mark','body'] as const
export type PartKind=typeof partKinds[number]
type Rig=ReturnType<typeof makeDragon>
export function partObjects(rig:Rig,kind:PartKind,variant=''):T.Object3D[]{
  const get=(name:string)=>rig.root.getObjectByName(name)
  const found=kind==='tail'?rig.fire.parent:kind==='wing'?get('Right wing'):kind==='crest'?get('Horn bands and crest'):
    kind==='shoulder'?get('Shoulder scale R'):kind==='mark'?get('Hind R upper'):get(variant==='sail'?'Mantle R':'Coiled body')
  if(!found)return []
  for(let o:T.Object3D|null=found;o;o=o.parent)if(!o.visible)return []
  return [found]
}
export function meshes(roots:T.Object3D[],deep=true){
  const out:T.Mesh[]=[]
  for(const root of roots){
    if(!deep){if((root as T.Mesh).isMesh)out.push(root as T.Mesh);continue}
    root.traverseVisible(o=>{if((o as T.Mesh).isMesh)out.push(o as T.Mesh)})
  }
  return out
}
export function count(list:T.Mesh[]){
  return {parts:list.length,triangles:Math.round(list.reduce((n,m)=>n+(m.geometry.index?.count??m.geometry.attributes.position.count)/3,0))}
}

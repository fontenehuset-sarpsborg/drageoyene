// Group equal shapes by their actual vertices, so a new species adds a row
// only when it brings a new sculpt. Runs in Node during the snapshot build.
import {makeDragon} from '../lab/bloodline/dragon'
import {ids,getLook} from '../lab/bloodline/spec'
import {fieldNote} from '../lab/bloodline/movements'
import {DURATION} from '../../docs/lab/motion.mjs'
import {buildings,count,meshes,partKinds,partObjects} from './models'

export function catalogue(){
  const groups=new Map<string,any>(),models:Record<string,any>={}
  for(const id of ids){
    const rig=makeDragon(id),look=getLook(id)
    models[id]={...count(meshes([rig.root])),battle:count(meshes([makeDragon(id,true).root])).triangles,
      gesture:fieldNote(id),colors:[look.main,look.light,look.belly,look.accent,look.glow]}
    for(const kind of partKinds)for(const variant of kind==='body'?['sail','coil']:['']){
      const list=meshes(partObjects(rig,kind,variant),kind!=='mark')
      if(!list.length||(kind==='mark'&&id==='ember'))continue
      let hash=0
      if(kind!=='mark')for(const m of list){
        const xyz=m.geometry.attributes.position.array
        for(let i=0;i<xyz.length;i++)hash=(Math.imul(hash,31)+Math.round(xyz[i]*500))|0
      }
      const key=[kind,variant,kind==='mark'?look.mark:hash].join('/')
      if(!groups.has(key))groups.set(key,{kind,...(variant?{variant}:{}),ids:[],triangles:count(list).triangles})
      groups.get(key).ids.push(id)
    }
  }
  const parts=[...groups.values()].sort((a,b)=>partKinds.indexOf(a.kind)-partKinds.indexOf(b.kind)||b.ids.length-a.ids.length)
  return {models,parts,clips:Object.entries(DURATION).map(([id,seconds])=>({id,seconds})),
    buildings:Object.entries(buildings).map(([id,b])=>({id,name:b.name,place:b.place,levels:b.levels??1,...count(meshes([b.make(b.levels??1)]))}))}
}

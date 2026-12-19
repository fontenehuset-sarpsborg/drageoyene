import {test} from 'node:test'
import assert from 'node:assert/strict'
import {coat} from '../docs/traits.mjs'
import {portraits,poseRect} from '../docs/atlas.mjs'

test('Each specialization adds its own adult armor without changing inherited ornaments or founders',t=>{
 const previous=[globalThis.Path2D,globalThis.document]
 t.after(()=>{[globalThis.Path2D,globalThis.document]=previous})
 globalThis.Path2D=class{constructor(shape){this.shape=shape}}
 let paths
 const ctx={
   drawImage(){},save(){},restore(){},scale(){},translate(){},
   fill(path){paths.push(path.shape)},stroke(path){paths.push(path.shape)},
   createLinearGradient(){return {addColorStop(){}}}
 }
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 for(const id of Object.keys(portraits)){
   for(const age of [0,1,2]){
     function render(genes){
       paths=[]
       coat(id,{},poseRect(id,age),0,genes)
       return paths
     }
     const wild={tier:4,mutations:['Rare markings','Special horns','Unique wings','Elemental aura']}
     const inherited=render(wild)
     assert.ok(inherited.length>0)
     assert.deepEqual(render({specialization:'unknown'}),render())
     const designs=new Set()
     for(const specialization of ['fang','scale','wing']){
       const armor=render({specialization})
       assert.equal(armor.length>0,age===2,id+' '+specialization)
       assert.deepEqual(render({...wild,specialization}),[...inherited,...armor])
       designs.add(armor.join('|'))
     }
     assert.equal(designs.size,age===2?3:1)
   }
 }
})

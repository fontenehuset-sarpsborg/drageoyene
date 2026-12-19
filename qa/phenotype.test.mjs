import {test} from 'node:test'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {pigment,coat,traits} from '../docs/traits.mjs'
import {portraits} from '../docs/atlas.mjs'

test('Pigments preserve alpha and produce inheritable colors independently of a chosen look',()=>{
 function render(degrees=0,flags=[],ink=null){
   const data=new Uint8ClampedArray([255,80,30,255,255,80,30,255,255,80,30,128,255,80,30,255,0,0,0,0])
   pigment({getImageData:()=>({data}),putImageData(){}},5,1,degrees,new Set(flags),ink)
   assert.deepEqual([data[3],data[7],data[11],data[19]],[255,255,128,0])
   return [...data]
 }
 const base=render(),prism=render(0,['Prismatic']),white=render(0,['Albino']),accent=render(0,[],'#77ffcc')
 assert.notDeepEqual(base,render(81))
 assert.notDeepEqual(prism.slice(0,3),prism.slice(4,7))
 assert.deepEqual(prism,render(0,['Prismatic']))
 assert.ok(white[1]>base[1]&&white[2]>base[2])
 assert.notDeepEqual(accent.slice(0,3),base.slice(0,3))
 assert.deepEqual(accent.slice(12),base.slice(12))
})

test('Wild anatomy renders on all species, and inherited rarity drives rig embellishments',async t=>{
 const previous=[globalThis.Path2D,globalThis.document]
 t.after(()=>{[globalThis.Path2D,globalThis.document]=previous})
 const paths=new Set()
 globalThis.Path2D=class{constructor(shape){assert.ok(shape.startsWith('M'));paths.add(shape)}}
 const ctx={drawImage(){},save(){},restore(){},scale(){},translate(){},stroke(){},fill(){},
   createLinearGradient(){return {addColorStop(){}}}}
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 const genes={tier:4,hue:0,mutations:['Unique wings','Special horns','Elemental aura','Rare markings']}
 for(const id in portraits){
   paths.clear()
   coat(id,{},portraits[id],0,{...genes,ink:traits[id][4]})
   assert.ok(paths.size>=14,id)
 }
 const compiled=await build({entryPoints:['src/armature.ts'],bundle:true,write:false,format:'esm',platform:'node'})
 const {rig}=await import('data:text/javascript;base64,'+Buffer.from(compiled.outputFiles[0].contents).toString('base64'))
 for(const [id,tier,gems] of [['ember',4,7],['eclipse',0,0]]){
   const actor=rig(id,{},portraits[id],0,{...genes,tier,ink:traits[id][4]})
   assert.equal(actor.mesh.skeleton.getBoneByName('head').children.length,gems)
   actor.pose(.25,'flight')
   actor.dispose()
 }
})

test('All 72 stage rigs have consistent pivots, growing ornaments and finite reveal poses',async t=>{
 const {poseRect}=await import('../docs/atlas.mjs')
 const {anatomy}=await import('../docs/traits.mjs')
 const compiled=await build({entryPoints:['src/armature.ts'],bundle:true,write:false,format:'esm',platform:'node'})
 const {rig}=await import('data:text/javascript;base64,'+Buffer.from(compiled.outputFiles[0].contents).toString('base64'))
 const previous=globalThis.document
 t.after(()=>{globalThis.document=previous})
 globalThis.document={createElement:()=>({getContext:()=>({drawImage(){}})})}
 for(const id of Object.keys(portraits)){
   let last=0
   for(const age of [0,1,2]){
     const rect=poseRect(id,age),body=anatomy(id,rect)
     assert.equal(body.age,age)
     assert.ok(body.span>last)
     last=body.span
     for(const key of ['hx','hy','wx','wy','tx','ty'])assert.ok(body[key]>0&&body[key]<1)
     const actor=rig(id,{},rect,0)
     for(const time of [0,.4,1.7,2.9]){
       actor.pose(time,'reveal')
       actor.mesh.updateMatrixWorld(true)
       actor.mesh.skeleton.update()
       assert.ok(actor.mesh.skeleton.boneMatrices.every(Number.isFinite),id)
     }
     actor.dispose()
   }
 }
})

import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {build} from 'esbuild'
import {book,ids,rarities} from '../docs/lab/bloodline/book.mjs'
import {refresh} from '../studio/bloodline-cache.cjs'
import {DURATION} from '../docs/lab/motion.mjs'

const code=await build({stdin:{contents:"export * from './src/lab/bloodline/dragon';export * from './src/lab/bloodline/spec'",resolveDir:process.cwd()},
 platform:'node',bundle:true,write:false,format:'cjs'})
const mod={exports:{}}
new Function('module',code.outputFiles[0].text)(mod)
const {makeDragon,getLook}=mod.exports

test('Each page has its own immutable art, power budget and fixed trait',()=>{
 const profiles=new Set()
 for(const id of ids){
   const d=book[id],s=getLook(id)
   assert.ok(Object.isFrozen(s))
   assert.equal(getLook(id,4,'dark'),s)
   assert.equal(s.name,d.name)
   assert.equal(s.tier,d.tier)
   assert.equal(s.role,d.role)
   for(const tint of ['main','shadow','light','belly','ink','membrane','horn','accent','glow'])assert.match(s[tint],/^#[0-9a-f]{6}$/)
   profiles.add([s.main,s.mark,s.tip,s.wing,s.membrane].join(' '))
   assert.ok(['Attack','HP'].includes(d.traitStat))
   assert.equal(d.traitBonus,(d.tier+1)*(d.traitStat==='HP'?4:1))
   const preTraitHealth=d.hp-(d.traitStat==='HP'?d.traitBonus:0)
   const preTraitAttack=d.attack-(d.traitStat==='Attack'?d.traitBonus:0)
   assert.ok(Math.abs(preTraitHealth+preTraitAttack*4-2*d.power)<=2.5,id)
   if(d.tier===4)assert.ok(d.parents.some(p=>book[p].tier>=3),d.name)
 }
 assert.equal(profiles.size,ids.length)
 assert.throws(()=>getLook('fire-water'),RangeError)
 assert.throws(()=>getLook('__proto__'),RangeError)
 const ranges=rarities.map((_,i)=>Object.values(book).filter(d=>d.tier===i).map(d=>d.power))
 for(let i=1;i<ranges.length;i++)assert.ok(Math.min(...ranges[i])>Math.max(...ranges[i-1]))
 assert.deepEqual(book.ashdrift.elements,['Smoke'])
 assert.equal(book.ashdrift.rarity,'Common')
 assert.equal(getLook('nightveil').wing,'dark')
 assert.equal(getLook('nightveil').tip,'dark')
 assert.equal(getLook('voltclaw').mark,'volt')
 assert.equal(getLook('voltclaw').tip,'volt')
})

test('Offline cover, face strip and every full portrait match the current book',()=>{
 const dir=new URL('../docs/lab/bloodline/',import.meta.url)
 const names=readdirSync(dir).filter(f=>f.endsWith('.webp'))
 assert.equal(ids.length,50)
 assert.deepEqual(names.sort(),[...ids,'faces'].map(s=>s+'.webp').sort())
 for(const f of names){
   const b=readFileSync(new URL(f,dir))
   assert.equal(b.toString('ascii',8,16),'WEBPVP8X')
   const size=[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)]
   assert.deepEqual(size,f==='faces.webp'?[144*ids.length,144]:[420,420],f)
 }
 refresh(true)
})

for(const small of [true,false])test('All '+ids.length+' '+(small?'arena':'book')+' models hold their attachments and poses',t=>{
 let peak=0
 for(const id of ids){
   const {root,pose}=makeDragon(id,small),{tier}=book[id]
   const gear=root.getObjectByName('Horn bands and crest')
   assert.equal(!!gear,tier>=1,id)
   if(gear)assert.equal(gear.parent.name,'Head')
   for(const side of ['R','L']){
     const shell=root.getObjectByName('Shoulder scale '+side)
     assert.equal(!!shell,tier>=3,id)
     if(shell)assert.equal(shell.parent.name,'Front '+side+' upper')
   }
   const nodes=[]
   let triangles=0
   root.traverseVisible(node=>{
     if(!node.isMesh)return
     const g=node.geometry
     triangles+=(g.index?.count??g.attributes.position.count)/3
     for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite),id)
     nodes.push(node)
   })
   assert.ok(triangles>0&&triangles<(small?50000:120000),id+' '+triangles)
   peak=Math.max(triangles,peak)
   for(const [mode,duration] of Object.entries(DURATION))for(const phase of [0,.25,.5,.75,1]){
     pose(mode,duration*phase,phase)
     root.updateMatrixWorld(true)
     assert.ok(nodes.every(m=>m.matrixWorld.elements.every(Number.isFinite)),id+' '+mode)
   }
 }
 t.diagnostic('Peak triangles '+peak)
})

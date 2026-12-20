import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile,stat} from 'node:fs/promises'
import {animate,breeds,flock,houses,treasures,tile} from '../docs/lab/cove/world.mjs'
import {DURATION} from '../docs/lab/motion.mjs'
import {anchors} from '../docs/lab/cove/breath.mjs'

const dir=new URL('../docs/lab/cove/',import.meta.url)
const file=name=>new URL(name,dir)
const read=name=>readFile(file(name),'utf8')

test('Suncrest only downloads after visiting and has a complete independent cache', async()=>{
 const worker=await read('sw.js')
 assert.match(worker,/suncrest-cove-/)
 const files=JSON.parse(worker.match(/const files=(.+)/)[1].replaceAll("'",'"'))
 const app=await read('cove.mjs')
 assert.doesNotMatch(app,/localStorage|indexedDB|supabase|posthog|player_progress/)
 for(const parent of ['../../sw.js','../sw.js'])assert.doesNotMatch(await read(parent),/cove\//)
 for(const path of files)assert.ok((await stat(file(path==='./'?'index.html':path))).size)
 for(const path of ['index.html','world.mjs','breath.mjs','../motion.mjs','cove.css','cove.mjs','live.mjs',
     '../lagoon.webp','ground.webp','perch.webp','towns.webp',...Object.keys(DURATION).map(k=>'crew-'+k+'.webp')]){
   assert.ok(files.includes(path),'missing '+path)
 }
 assert.match(await read('../index.html'),/href="cove\/"/)
})

test('The comparison uses four species, three buildings, two treasures and every jaw anchor',async()=>{
 assert.equal(breeds.length,4)
 assert.equal(houses.length,3);assert.equal(treasures.length,2)
 assert.equal(anchors.length,breeds.length)
 for(const row of anchors){
   assert.equal(row.length,8)
   for(const [x,y] of row){
     assert.ok(Number.isFinite(x)&&Number.isFinite(y))
     assert.ok(x>1&&x<tile.dragon[0]/2&&Math.abs(y-tile.dragon[2])<tile.dragon[1]/2)
   }
 }
 for(const mode of Object.keys(DURATION)){
   const buf=await readFile(file('crew-'+mode+'.webp'))
   assert.equal(buf.toString('ascii',8,16),'WEBPVP8X')
   assert.equal(buf.readUIntLE(24,3)+1,8*224)
   assert.equal(buf.readUIntLE(27,3)+1,4*192)
 }
})

test('Actor count and animation stay deterministic at every load and species choice',()=>{
 for(const count of [1,6,12])for(let seed=0;seed<4;seed++){
   const roster=flock(count,seed)
   assert.equal(roster.length,count)
   assert.equal(roster[0].species,seed)
   assert.equal(new Set(roster.map(d=>d.species)).size,Math.min(count,4))
   for(const slot of roster)for(const mode of Object.keys(DURATION)){
     assert.deepEqual(animate(slot,0,mode,true,true),animate(slot,7,mode,true,true))
     for(let k=0;k<24;k++){
       const d=animate(slot,k/24*DURATION[mode],mode,true,false)
       assert.ok([d.x,d.y,d.z,d.s,d.p].every(Number.isFinite))
       assert.ok(d.p>=0&&d.p<1&&d.s>0&&d.y>=0)
     }
   }
 }
})

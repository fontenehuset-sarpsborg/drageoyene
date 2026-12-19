// Run from repository root. The deployed duel engine uses legacy element names.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { BALANCE as game } from '../docs/game.mjs'
import { BALANCE as duel } from '../supabase/functions/duel/game.mjs'
import { portraits, tides } from '../docs/atlas.mjs'
import { traits } from '../docs/traits.mjs'
const roster=game.dragons.map(({id,element})=>({id,element:duel.elements[game.elements.indexOf(element)]}))
const file='supabase/functions/duel/game.mjs'
if(process.argv.includes('--sync')){
 const missing=roster.filter(d=>!duel.dragons.some(e=>e.id===d.id))
 if(missing.length){
   const source=readFileSync(file,'utf8')
   const end=source.indexOf('\n  ],',source.indexOf('  dragons: ['))
   assert.ok(end>0)
   writeFileSync(file,source.slice(0,end)+',\n'+missing.map(d=>'    '+JSON.stringify(d)).join(',\n')+source.slice(end))
 }
}else{
 assert.deepEqual(duel.dragons.map(({id,element})=>({id,element})),roster)
 assert.equal(new Set(tides).size,12)
 for(const id of tides){
   assert.ok(traits[id] && portraits[id]?.[4])
   assert.ok(game.dragons.find(d=>d.id===id)?.lore)
 }
 for(const name of ['tides-1','tides-2','tides-3','tides-eggs']){
   const path='docs/'+name+'.webp'
   assert.equal(readFileSync(path).subarray(8,12).toString(),'WEBP')
   assert.ok(readFileSync('docs/sw.js','utf8').includes('./'+name+'.webp'))
 }
 console.log(roster.length+' species verified across client and duel catalogue')
}

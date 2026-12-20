import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile,stat} from 'node:fs/promises'
import {layout} from '../docs/lab/formation/layout.mjs'
import {anchors} from '../docs/lab/formation/breath.mjs'
const path=name=>new URL('../docs/lab/formation/'+name,import.meta.url)

test('Six perches and five distinct spell targets fit phone and tablet play areas',()=>{
  for(const [width,height] of [[320,568],[375,667],[390,844],[430,932],[568,320],[667,375],[844,390],[1024,768],[768,1024],[1280,720]]){
    const tall=height>=width
    const top=tall?117:58,bottom=height-81
    const {teams,moves,size}=layout(width,top,bottom,tall)
    assert.equal(teams.flat().length,6)
    assert.equal(moves.length,5)
    assert.ok(size>=44)
    const points=[...teams.flat().map(p=>({x:p.x,y:p.y-p.w*.186})),...moves]
    for(const [i,p] of points.entries()){
      assert.ok(p.x>=22&&p.x<=width-22&&p.y>=top+22&&p.y<=bottom-22,[width,height,i])
      for(const q of points.slice(i+1))assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>=44,[width,height,i])
    }
  }
})

test('Formation offline assets include both model generations and only use local resources',async()=>{
  const sw=await readFile(path('sw.js'),'utf8')
  const files=JSON.parse(sw.match(/const files=(.+)/)[1].replaceAll("'",'"'))
  for(const f of files){
    assert.ok(path(f).href.startsWith(path('../../').href))
    assert.ok((await stat(path(f==='./'?'index.html':f))).size,f)
  }
  for(const f of ['board.mjs','layout.mjs','rig.mjs','breath.mjs','../combat/stage.mjs','../combat/battle.mjs','../cove/crew-idle.webp','crew-idle.webp'])assert.ok(files.includes(f),f)
  assert.doesNotMatch(await readFile(path('board.mjs'),'utf8'),/localStorage|indexedDB|supabase|player_progress/)
  assert.doesNotMatch(await readFile(path('../../sw.js'),'utf8'),/lab\/formation/)
})

test('Four original shapes have full animation rows and eight strike anchors each',async()=>{
  assert.equal(anchors.length,4)
  for(const row of anchors){
    assert.equal(row.length,8)
    for(const [x,y] of row)assert.ok(x>0&&x<3.36&&Math.abs(y-1.34)<2.88)
  }
  for(const move of ['idle','walk','flight','strike']){
    const bytes=await readFile(path('crew-'+move+'.webp'))
    assert.equal(bytes.toString('ascii',8,16),'WEBPVP8X')
    assert.equal(1+bytes.readUIntLE(24,3),224*8)
    assert.equal(1+bytes.readUIntLE(27,3),192*4)
  }
})

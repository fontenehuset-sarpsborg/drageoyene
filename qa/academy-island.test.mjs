import test from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B,academyOpen,newSave} from '../docs/game.mjs'
import {FARM} from '../docs/care.mjs'
import {sprite} from '../docs/grove.mjs'
import {available,blocked,findSpace,goods,initialize,place,purchaseAction,shape,storeItems,swap} from '../docs/land.mjs'

const academy=B.academy.building

test('Academy unlocks after one campaign win and spends coins only on valid placement',()=>{
  const s=newSave()
  initialize(s)
  const [,cost]=goods[academy]
  const site=findSpace(s,academy,11,14)
  assert.equal(academyOpen(s),false)
  assert.equal(goods[academy][0],'Dragon Academy')
  assert.deepEqual(shape(site),[3,3])
  assert.equal(available(s,academy),'1 win')
  assert.equal(place(s,site),false)
  s.clears[0]={medals:1,score:1}
  s.coins=cost-1
  assert.equal(place(s,site),false)
  s.coins=cost
  const before=structuredClone(s)
  const nest=s.sites.find(p=>p?.t===0)
  assert.equal(place(s,{...site,x:nest.x,y:nest.y}),false)
  assert.equal(place(s,{...site,x:30,y:6}),false)
  assert.deepEqual(s,before)
  assert.equal(place(s,site),true)
  assert.equal(academyOpen(s),true)
  assert.equal(s.coins,0)
  assert.equal(available(s,academy),'Owned')
})

test('A single Academy can move, swap and return from storage for free across reloads',()=>{
  const s=newSave()
  s.clears[0]={medals:1,score:1}
  s.coins=1000
  initialize(s)
  assert.ok(place(s,findSpace(s,FARM,11,14)))
  const farm=s.sites.length-1
  assert.ok(place(s,findSpace(s,academy,11,14)))
  const i=s.sites.length-1,coins=s.coins
  const destination=findSpace(s,academy,8,11)
  assert.equal(place(s,destination),false)
  assert.ok(place(s,destination,i))
  assert.ok(swap(s,i,farm))
  assert.equal(purchaseAction(s,i,'upgrade'),false)
  assert.equal(purchaseAction(s,i,'clear'),false)
  assert.ok(storeItems(s,[i]))
  assert.equal(academyOpen(s),false)
  const restored=JSON.parse(JSON.stringify(s))
  initialize(restored)
  assert.deepEqual(restored,s)
  assert.equal(available(restored,academy),'Owned')
  const site=findSpace(restored,academy,11,14)
  assert.equal(place(restored,site),false)
  assert.ok(place(restored,site,i))
  assert.equal(academyOpen(restored),true)
  assert.equal(restored.sites[i].stored,false)
  assert.equal(blocked(restored,restored.sites[i],[i]),'')
  assert.equal(restored.sites.filter(p=>p?.t===academy).length,1)
  assert.equal(restored.coins,coins)
})

test('The Academy sprite is separate from all farm and crop art',()=>{
  const art=sprite(academy)
  assert.deepEqual(art,{file:'academy',side:512,rect:[0,0,512,512]})
  for(const frame of [18,19,20,21,22,23])assert.equal(sprite(FARM,frame).file,'crops')
})

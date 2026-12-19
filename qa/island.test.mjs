import test from 'node:test'
import assert from 'node:assert/strict'
import {BALANCE as B,newSave,unlocked,startPair,nestJobs,hatch} from '../docs/game.mjs'
import {initialize,obstacle,findSpace,place,blocked,bounds,swap,moveGroup,purchaseAction,storeItems,unlock,zone} from '../docs/land.mjs'
import {FARM,residents,capacity,moveIn,feed,plant,harvest} from '../docs/care.mjs'

function island(allSpecies=false){
  const s=newSave()
  s.coins=10000
  s.clears=Object.fromEntries(B.stages.map((_,i)=>[i,{medals:1,score:100}]))
  if(allSpecies)s.hatched=B.dragons.filter(d=>d.recipe).map(d=>d.id)
  initialize(s)
  return s
}
function reload(s){
  const loaded=JSON.parse(JSON.stringify(s))
  initialize(loaded)
  assert.deepEqual(loaded,s)
  return loaded
}
function build(s,t){
  const p=findSpace(s,t,11,14)
  assert.ok(p && place(s,p),B.land.goods[t][0])
  return s.sites.length-1
}

test('All upgradable buildings preserve their footprint at each tier and after storage',()=>{
  for(const t of [1,2,3,4,5,6,FARM]){
    let s=island()
    const i=build(s,t),footprint=bounds(s.sites[i])
    for(let tier=1;tier<B.buildMax;tier++){
      const expected=s.coins-B.land.goods[t][1]-B.buildStep*tier
      assert.ok(purchaseAction(s,i,'upgrade'))
      s=reload(s)
      assert.equal(s.sites[i].l,tier+1)
      assert.equal(s.coins,expected)
      assert.deepEqual(bounds(s.sites[i]),footprint)
    }
    const balance=s.coins,site={...s.sites[i]}
    assert.ok(!purchaseAction(s,i,'upgrade'))
    assert.ok(storeItems(s,[i]))
    s=reload(s)
    assert.ok(place(s,{...site,l:1},i))
    assert.deepEqual(s.sites[i],site)
    assert.equal(s.coins,balance)
  }
})

test('A full island supports all 24 residents, three farms and both combat buildings without overlaps',()=>{
  const s=island(true)
  const houses=[1,2,3,4,1,2,3,4].map(t=>build(s,t))
  for(const i of houses){
    while(s.sites[i].l<B.buildMax)assert.ok(purchaseAction(s,i,'upgrade'))
    for(const d of unlocked(s)){
      if(s.homes[d.id]===-1 && d.element===B.elements[s.sites[i].t-1] && residents(s,i).length<capacity(s.sites[i]))assert.ok(moveIn(s,d.id,i))
    }
    assert.equal(residents(s,i).length,3)
  }
  for(const t of [FARM,FARM,FARM,5,6])build(s,t)
  assert.equal(new Set(houses.flatMap(i=>residents(s,i))).size,24)
  const loaded=reload(s)
  loaded.sites.forEach((p,i)=>{if(p&&!obstacle(p.t))assert.equal(blocked(loaded,p,[i]),'')})
  assert.ok(swap(loaded,houses[0],houses[1]))
  assert.deepEqual(loaded.homes,s.homes)
  assert.ok(storeItems(loaded,[houses[0],houses[1]]))
  for(const [id,i] of Object.entries(s.homes))assert.equal(loaded.homes[id],houses.slice(0,2).includes(i)?-1:i)
  reload(loaded)
})

test('Moving and swapping a planted farm and occupied den preserves both identities and harvest time',()=>{
  let s=island()
  const den=build(s,1),farm=build(s,FARM)
  assert.ok(feed(s,'ember'))
  assert.ok(plant(s,farm,0,1000))
  const snapshot=structuredClone(s)
  assert.ok(!storeItems(s,[den,farm]))
  assert.ok(!moveGroup(s,[farm,den],-1,0))
  assert.deepEqual(s,snapshot)
  assert.ok(swap(s,den,farm))
  assert.ok(moveGroup(s,[den,farm],5,17))
  s=reload(s)
  assert.equal(s.coins,snapshot.coins)
  assert.deepEqual(s.meals,snapshot.meals)
  assert.deepEqual(residents(s,den),['ember'])
  assert.deepEqual(s.sites[farm].crop,snapshot.sites[farm].crop)
  assert.equal(harvest(s,farm,180999),0)
  assert.equal(harvest(s,farm,181000),8)
  assert.equal(harvest(reload(s),farm,181001),0)
})

test('A moving nest keeps a ready egg and an overlapping pair across both island expansions',()=>{
  let s=island()
  const nest=s.sites.findIndex(p=>p?.t===0)
  assert.ok(startPair(s,'sunroot',0))
  assert.ok(startPair(s,'jade',1800000))
  for(const [r,x,y] of [[1,30,6],[2,27,21]]){
    assert.ok(unlock(s,r))
    const p=findSpace(s,0,x,y)
    assert.equal(zone(p.x,p.y),r)
    assert.ok(place(s,p,nest))
    s=reload(s)
    assert.deepEqual(nestJobs(s,3600000).map(j=>[j.egg,j.name]),[['sunroot','Ready'],['jade','Hatching']])
  }
  assert.ok(hatch(s,'sunroot',3600000))
  initialize(s)
  assert.ok(!hatch(s,'jade',5399999))
  assert.ok(hatch(reload(s),'jade',5400000))
})

import {sprite} from '../docs/grove.mjs'
test('All seven upgradeable buildings have separate tiers and all nine farm states are mapped',()=>{
 const cells=new Set()
 for(let l=1;l<=3;l++){
   for(const t of [1,2,3,4,5,6,FARM])for(const frame of t===FARM?[18,19,20]:[undefined]){
     const {file,rect,side}=sprite(t,frame,l)
     const [x,y,w,h]=rect
     assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=side&&y+h<=side)
     cells.add(file+'-'+rect)
   }
 }
 assert.equal(cells.size,27)
})

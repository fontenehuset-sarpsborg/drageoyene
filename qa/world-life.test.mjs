import test from 'node:test'
import assert from 'node:assert/strict'
import {ids} from '../docs/lab/arena/rules.mjs'
import {districts} from '../docs/starfall.mjs'
import {homes,life} from '../src/world/life.mjs'

const feet=(a,b)=>Math.hypot(a.x-b.x,(a.y-a.lift)-(b.y-b.lift))
const observe=(t,night=false)=>life(t,{night})

test('Starfall Cay has exactly the eleven arena species and each lives in its own district',()=>{
  assert.deepEqual(homes.map(d=>d.id).sort(),[...ids].sort())
  for(const d of homes){
    assert.ok(districts[d.kind].members.includes(d.id),d.id)
    assert.ok(d.w>120)
    assert.ok(Object.isFrozen(d))
  }
  const first=life(0)
  first[0].x=99999
  assert.notEqual(life(0)[0].x,99999)
})

// The measured character bounds cover 97% of nominal width, with a little
// space under the projected feet. Test ground and air in the same projection.
function overlap(a,b) {
  const x=Math.min(a.x+a.w*.485,b.x+b.w*.485)-Math.max(a.x-a.w*.485,b.x-b.w*.485)
  if(x<=0)return 0
  const y1=a.y-a.lift,y2=b.y-b.lift
  const y=Math.min(y1+a.w*.084,y2+b.w*.084)-Math.max(y1-a.w*.77,y2-b.w*.77)
  return Math.max(0,y)*x/(.97*.854*Math.min(a.w,b.w)**2)
}

test('The whole flock walks, rests, plays and flies without jumps or crowding',()=>{
  const poses=new Map(ids.map(id=>[id,new Set()]))
  let previous=life(0),worst=0,jump=0,naps=0,nightNaps=0
  for(let frame=1;frame<=6300;frame++){
    const t=frame/15,flock=observe(t)
    let flyers=0
    for(let i=0;i<flock.length;i++){
      const d=flock[i]
      assert.equal(d.id,previous[i].id)
      assert.ok(d.p>=0&&d.p<1&&Math.abs(d.dir)===1&&d.lift>=0)
      assert.ok(Math.abs(d.x)+d.w*.55<720&&d.y-d.lift-d.w*.9>-500&&d.y<420)
      assert.ok(Number.isFinite(d.tilt)&&d.status.length>0)
      poses.get(d.id).add(d.pose)
      if(d.pose==='flight')flyers++
      if(d.pose==='sleep')naps++
      jump=Math.max(jump,feet(d,previous[i]))
      for(let j=0;j<i;j++)worst=Math.max(worst,overlap(d,flock[j]))
    }
    assert.ok(flyers<=1)
    nightNaps+=observe(t,true).filter(d=>d.pose==='sleep').length
    previous=flock
  }
  for(const [id,p] of poses)for(const pose of ['idle','sleep','walk','play','flight']){
    assert.ok(p.has(pose),id+' never uses '+pose)
  }
  assert.ok(worst<.2,'Silhouette proxies overlap by '+worst)
  assert.ok(jump<19,'One dropped frame moved a dragon '+jump+' pixels')
  assert.ok(nightNaps>naps)
})

test('Paired dragons answer a hop and the waterfall flight opens a path',()=>{
  const pair=life(2.94)
  assert.deepEqual(pair.slice(0,2).map(d=>d.pose),['play','play'])
  assert.ok(pair[0].dir===1&&pair[1].dir===-1&&pair[0].p>pair[1].p)
  const fly=life(124)
  const hero=fly.find(d=>d.id==='ember')
  assert.equal(hero.pose,'flight')
  assert.ok(hero.lift>200)
  for(const d of fly.slice(0,4))assert.ok(Math.abs(d.x)>190)
})

test('Actions can interrupt a walk, a nap or a flying pass and rejoin the day',()=>{
  for(const start of [0,9.8,17.2,64,123.5,137.1,208.96,3600.5]){
    const before=life(start)
    for(const [pose,duration] of [['play',1.2],['strike',1.42],['sleep',4],['flight',5.4]]){
      for(const from of before){
        const at=age=>life(start+age,{action:{id:from.id,pose,age,duration,from}})
        const middle=at(duration/2).find(d=>d.id===from.id)
        assert.equal(middle.pose,pose)
        if(pose==='play'||pose==='flight')assert.ok(middle.lift>0)
        for(let step=0;step<=16;step++){
          const flock=at(duration*step/16)
          assert.ok(flock.filter(d=>d.pose==='flight').length<=1)
          assert.ok(flock.every(d=>d.p>=0&&d.p<1))
        }
        const on=at(0),off=at(duration-1e-5),after=life(start+duration)
        for(let j=0;j<before.length;j++){
          assert.ok(feet(on[j],before[j])<.01)
          assert.ok(feet(off[j],after[j])<.01)
        }
        assert.deepEqual(at(duration),after)
      }
    }
  }
})

test('Low motion is stationary and the clock is deterministic across pauses and reloads',()=>{
  for(const night of [false,true]){
    const still=life(0,{night,low:true})
    assert.deepEqual(life(9002,{night,low:true}),still)
    assert.ok(still.every((d,i)=>d.lift===0&&feet(d,{...homes[i],lift:0})===0))
    for(const pose of ['play','flight','sleep','strike']){
      const action={id:'nightveil',pose,duration:3,age:.1}
      const held=life(0,{night,low:true,action})
      assert.equal(held.find(d=>d.id===action.id).pose,pose)
      action.age=2.95
      assert.deepEqual(held,life(2.85,{night,low:true,action}))
    }
  }
  const a=life(10.235)
  life(1260)
  assert.deepEqual(life(10.235),a)
  assert.deepEqual(life(10.235,{action:{id:'lost',pose:'play',duration:2,age:1}}),a)
  assert.deepEqual(life(NaN),life(0))
})

test('Rapid taps pick up the previous flight and rain changes idle activity without a jump',()=>{
  const clear=life(0,{low:true}),wet=life(0,{low:true,rain:true})
  for(const [i,h] of homes.entries()){
    assert.notEqual(clear[i].status,wet[i].status)
    assert.equal(feet(clear[i],wet[i]),0)
    const flight=life(3,{action:{id:h.id,pose:'flight',age:2.7,duration:5.4}})
    const from=flight[i]
    assert.equal(from.pose,'flight')
    for(const [pose,duration] of [['flight',5.4],['play',1.2],['strike',1.42]]){
      const trigger=age=>life(3+age,{action:{id:h.id,age,duration,from,pose}})
      const first=trigger(0)
      for(let j=0;j<flight.length;j++)assert.ok(feet(first[j],flight[j])<.01)
      assert.equal(trigger(duration/2)[i].pose,pose)
      assert.deepEqual(trigger(duration),life(3+duration))
    }
  }
})

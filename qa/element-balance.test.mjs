import test from 'node:test'
import assert from 'node:assert/strict'
import {memoryDriver} from '../docs/development-center/workspace.mjs'
import {ids,name,baseline,analyse,change,impact,load,save,differences,decode,encode} from '../docs/development-center/production/element-balance.mjs'

test('18 owner candidates, the original 3 vs 3 proposal and all 3078 matchups',()=>{
  assert.equal(ids.map(name).join(' '),'Ild Vann Natur Lyn Røyk Mørke Jord Lys Is Vind Damp Stein Metall Sand Lava Gift Psyke Kaos')
  assert.equal(baseline.length,324)
  const {profiles,single,dual}=analyse(baseline)
  assert.equal(profiles.length,171)
  assert.equal(new Set(profiles.map(p=>p.types.slice().sort().join('-'))).size,171)
  assert.equal(new Set(profiles.map(p=>p.hits.join('-'))).size,171)
  assert.equal(profiles.flatMap(p=>p.hits).length,3078)
  assert.ok(profiles.slice(0,18).every(p=>p.weak.length===3&&p.resist.length===3&&p.attack===100))
  assert.equal(single,100)
  assert.ok(Math.abs(dual-110.20792722547)<1e-7)
  for(const p of profiles){
    assert.ok(p.weak.length>=3&&p.weak.length<=6)
    for(const [i,a] of ids.entries()){
      assert.equal(impact(baseline,a,...p.types.slice().reverse()),p.hits[i])
      assert.ok([60,75,100,125,140].includes(p.hits[i]))
    }
  }
})

test('one edit is directional, recalculates exactly its 18 target profiles, exposes outliers',()=>{
  assert.equal(impact(baseline,'ice','steam','fire'),60)
  assert.equal(impact(baseline,'earth','fire','steam'),140)
  const m=change(baseline,'water','fire',-1)
  assert.equal(impact(m,'water','fire'),75)
  assert.equal(impact(m,'fire','water'),75)
  assert.equal(impact(baseline,'water','fire'),125)
  assert.equal(differences(m).length,1)
  const before=analyse(baseline),after=analyse(m)
  assert.equal(after.profiles.filter((p,i)=>p.hits[1]!==before.profiles[i].hits[1]).length,18)
  let demo=m
  for(const a of ids)demo=change(demo,a,'fire',0)
  assert.equal(analyse(demo).profiles[0].weak.length,0)
  assert.equal(impact(change(m,'water','steam',1),'water','fire','steam'),100)
  assert.throws(()=>impact(m,'water','fire','fire'))
  assert.throws(()=>change(m,'wood','fire',1))
  assert.throws(()=>change(m,'water','fire',2))
})

test('private versioned draft lives in its own store, survives reload, rejects stale writers and malformed data',async()=>{
  const db=memoryDriver(),a=await load(db)
  assert.equal(a,baseline)
  assert.deepEqual(await db.all('records'),[])
  const b=change(a,'fire','steam',1)
  await save(db,a,b)
  assert.equal(await load(db),b)
  await assert.rejects(save(db,a,baseline))
  assert.equal(await load(db),b)
  assert.equal(decode(encode(b)),b)
  for(const bad of [null,42,'',b,b+'0','<script>',encode(b).replace('v1','v9'),encode(b).slice(0,-1)+'!'])
    assert.throws(()=>decode(bad))
  const [row]=await db.all('records')
  await db.update('records',row.id,()=>({...row,future:true}))
  await assert.rejects(load(db))
  await assert.rejects(save(db,b,a))
  assert.equal((await db.get('records',row.id)).future,true)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {memoryDriver} from '../docs/development-center/workspace.mjs'
import {groups,candidates,chosen,matches,counts,parseNames,matchup,loadDraft,changeDraft} from '../docs/development-center/production/type-catalog.mjs'

const ids=candidates.map(t=>t.id)

test('every candidate has a distinct module idea, and the prototype elements remain available',()=>{
  assert.equal(ids.length,48)
  for(const field of ['id','name','english','idea'])assert.equal(new Set(candidates.map(t=>t[field])).size,ids.length)
  for(const t of candidates){
    assert.ok(/^[a-z]+$/.test(t.id))
    assert.ok(['Horn','Nakke','Rygg','Vinger','Hale'].includes(t.part))
    assert.ok(groups.some(([id])=>id===t.group))
  }
  const prototype=JSON.parse(readFileSync(new URL('../docs/development-center/data.json',import.meta.url),'utf8'))
  assert.deepEqual(new Set(candidates.filter(t=>t.group==='legacy').map(t=>t.english)),
    new Set(prototype.species.flatMap(t=>t.elements)))
})

test('recommendations cover five parts equally without writing or preselecting anything',async()=>{
  const picks=candidates.filter(t=>t.recommended)
  assert.equal(picks.length,15)
  assert.ok(candidates.filter(t=>t.group==='legacy').every(t=>t.recommended))
  for(const part of ['Hale','Nakke','Horn','Rygg','Vinger'])
    assert.equal(picks.filter(t=>t.part===part).length,3)
  assert.equal(picks.flatMap((t,i)=>picks.slice(i+1).filter(u=>u.part!==t.part)).length,90)
  assert.deepEqual(counts(picks.length),{single:15,pairs:105,relations:225,targets:1800})
  const db=memoryDriver()
  assert.deepEqual(chosen(await loadDraft(db)),[])
  await changeDraft(db,['wind'],true)
  assert.deepEqual(chosen(await loadDraft(db)).map(t=>t.id),['wind'])
  assert.equal(chosen(await loadDraft(db))[0].recommended,false)
})

test('a blank type draft starts empty, editing merges changes across tabs, no changes to player or approvals',async()=>{
  const db=memoryDriver()
  assert.equal((await loadDraft(db)).size,0)
  assert.equal((await db.all('records')).length,0)
  await changeDraft(db,['water'],true)
  await changeDraft(db,['nature','fire'],true)
  await changeDraft(db,['fire'],true)
  await changeDraft(db,['nature'],false)
  assert.deepEqual([...await loadDraft(db)],['fire','water'])
  assert.deepEqual(await db.all('records'),[{id:'draft',version:1,types:['fire','water']}])
  await assert.rejects(changeDraft(db,['ice','unknown'],true))
  assert.deepEqual([...await loadDraft(db)],['fire','water'])
  await changeDraft(db,['fire','water'],false)
  assert.equal((await loadDraft(db)).size,0)
})

test('newer and malformed drafts remain intact on read or write failure',async()=>{
  const db=memoryDriver()
  for(const fields of [{version:2},{future:'extra'},{types:['unknown']},{types:null},{types:['fire','fire']},{types:[{}]}]){
    const row={id:'draft',version:1,types:['storm'],...fields}
    await db.update('records',row.id,()=>row)
    await assert.rejects(loadDraft(db))
    await assert.rejects(changeDraft(db,['water'],true))
    assert.deepEqual(await db.get('records',row.id),row)
  }
})

test('search includes module placement, names in both languages and plain keyboard spellings',()=>{
  const find=q=>candidates.filter(t=>matches(t,q)).map(t=>t.id)
  assert.ok(find('  RØYK ').includes('smoke'))
  assert.ok(find('royk').includes('smoke'))
  assert.ok(find('tyngdekraft').includes('gravity'))
  assert.ok(find('gravity').includes('gravity'))
  assert.deepEqual(find('hale'),candidates.filter(t=>t.part==='Hale').map(t=>t.id))
  assert.equal(find('').length,48)
  assert.deepEqual(find('<script>'),[])
})

test('the shared text round trips all names, deduplicates aliases and rejects unknown terms atomically',()=>{
  const all=chosen(new Set(ids))
  for(const field of ['english','name'])assert.deepEqual(parseNames(all.map(t=>t[field]).join(', ')),ids)
  assert.deepEqual(parseNames('Ild, Fire, VANN\nSmoke; Røyk, is'),['fire','water','smoke','ice'])
  for(const bad of ['',',','Ild, <img>', 'Fire, unknown','a'.repeat(2001),null])assert.throws(()=>parseNames(bad))
})

test('one or two defender types are distinct and unordered, matchups remain directional and unscored',()=>{
  assert.deepEqual(counts(0),{single:0,pairs:0,relations:0,targets:0})
  assert.deepEqual(counts(1),{single:1,pairs:0,relations:1,targets:1})
  assert.deepEqual(counts(3),{single:3,pairs:3,relations:9,targets:18})
  assert.deepEqual(counts(48),{single:48,pairs:1128,relations:2304,targets:56448})
  assert.deepEqual(matchup('electric','water','nature'),[['Lyn','Vann'],['Lyn','Natur']])
  assert.deepEqual(matchup('water','electric'),[['Vann','Lyn']])
  assert.deepEqual(matchup('fire','fire'),[['Ild','Ild']])
  assert.deepEqual(matchup('fire','water','water'),[])
  assert.deepEqual(matchup('fire','water','missing'),[])
  assert.deepEqual(matchup('none','water'),[])
})

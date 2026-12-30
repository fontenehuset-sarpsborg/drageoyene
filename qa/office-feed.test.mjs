import test from 'node:test'
import assert from 'node:assert/strict'
import {fetchAgents} from '../docs/development-center/office/feed.mjs'
import {gitSha} from '../docs/development-center/sync.mjs'

test('cold start reads a single snapshot and only newer or invalid rows separately',async()=>{
  const file=(name,sha)=>({type:'file',name,sha})
  const text=id=>JSON.stringify({id,state:'waiting'})
  const [old,live,next,broken]=await Promise.all(['old','live','next','broken'].map(id=>gitSha(text(id))))
  const day=new Date().toISOString().slice(0,10).replaceAll('-','')
  const files=[file('index.json','index1'),file('20250101-old.json',old),file(day+'-live.json',live),file(day+'-next.json',next),file(day+'-broken.json',broken)]
  const snapshot={schema:1,live:{[old]:text('old'),[live]:text('live'),[broken]:text('tampered'),[await gitSha(text('gone'))]:text('gone')},waiting:[{id:'archived',state:'waiting'}]}
  const calls=[],hub={call:async()=>files,blob:async sha=>{
    calls.push(sha)
    return new Blob([sha==='index1'?JSON.stringify(snapshot):sha===next?text('next'):sha===broken?text('broken'):'{}'])
  }}
  assert.deepEqual((await fetchAgents(hub)).map(r=>r.id).sort(),['archived','broken','live','next','old'])
  assert.deepEqual(calls.sort(),['index1',broken,next].sort())
  await fetchAgents(hub)
  assert.equal(calls.length,3)
})

test('a folder without a snapshot still includes older tasks, even after 600 files',async()=>{
  const files=Array.from({length:603},(_,i)=>({type:'file',name:'20241111-test'+i+'.json',sha:'file-'+i}))
  const hub={call:async()=>files,blob:async sha=>new Blob([JSON.stringify({id:sha})])}
  assert.equal((await fetchAgents(hub)).length,603)
})

test('at the folder listing limit use a complete tree or report incomplete data',async()=>{
  const hub={call:async()=>Array(1000).fill({type:'dir'}),blob:async()=>new Blob(['{"id":"older"}'])}
  await assert.rejects(fetchAgents(hub),/ufullstendig/)
  hub.head=async()=>({files:new Map([['agents/20261210-older.json','s1'],['agents/archive/2026-12/20261210-older.json','s2']])})
  assert.deepEqual(await fetchAgents(hub),[{id:'older'}])
})

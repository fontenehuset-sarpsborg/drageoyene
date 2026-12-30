import test from 'node:test'
import assert from 'node:assert/strict'
import {queueClient} from '../docs/development-center/production/queue/page.mjs'

function fixture() {
  const files = new Map([['workshop/queue.json','first']])
  const items = ['baby','young','adult'].map(id => ({id,version:3}))
  const queue = {revision:'a'.repeat(64),paused:false,readonly:false,
    jobs:items.map(({id,version}) => ({id,version,age:id,design:'classic',status:'review',images:{}}))}
  const actions = []
  const hub = {
    inspect: async()=>({private:true}),
    head: async branch=>{
      assert.equal(branch,'main')
      return {tree:'base',commit:'head',files}
    },
    blob: async()=>new Blob([JSON.stringify(queue)]),
    call:async(path,method,body)=>{
      if(path==='/git/trees'){
        assert.equal(body.base_tree,'base')
        const entry=body.tree[0]
        assert.match(entry.path,/^workshop\/actions\/[a-f0-9-]{36}\.json$/)
        files.set(entry.path,'response')
        actions.push(JSON.parse(entry.content))
        return {sha:'next'}
      }
      if(path==='/git/commits'){
        assert.deepEqual(body.parents,['head'])
        return {sha:'new'}
      }
      assert.equal(path,'/git/refs/heads/main')
      assert.equal(method,'PATCH')
      assert.deepEqual(body,{sha:'new',force:false})
    }
  }
  return {hub,items,queue,actions,files}
}

test('an answer is scoped to one revision and cannot be repeated after reload',async()=>{
  const {hub,items,queue,actions}=fixture()
  const api=queueClient(hub)
  await api.load()
  const input={action:'revise',...items[0],comment:'Rundere'}
  await api.act({...input,ignored:1})
  assert.deepEqual(actions,[{revision:queue.revision,...input}])
  const second=queueClient(hub)
  const state=await second.load()
  assert(state.jobs[0].pending)
  assert(!state.jobs[1].pending)
  await assert.rejects(second.act(input))
  await assert.rejects(second.act({action:'approveSet',items}))
  assert.equal(actions.length,1)
})

test('all three versions required for a set, locking individual responses too',async()=>{
  const {hub,items,actions}=fixture()
  const api=queueClient(hub)
  await api.load()
  await assert.rejects(api.act({action:'approveSet',items:items.slice(1)}))
  await assert.rejects(api.act({action:'approveSet',items:[items[0],items[1],items[1]]}))
  await api.act({action:'approveSet',items})
  assert((await api.load()).jobs.every(j=>j.pending))
  await assert.rejects(api.act({action:'approve',...items[2]}))
  assert.equal(actions.length,1)
})

test('no write when disconnected, public, stale, read-only or invalid',async()=>{
  const {hub,queue,files,actions}=fixture()
  let connected=true
  const api=queueClient(hub,()=>connected)
  const request={action:'approve',id:'baby',version:3}
  await api.load()
  await assert.rejects(api.act({...request,version:2}))
  await assert.rejects(api.act({...request,action:'publish'}))
  await assert.rejects(api.act({...request,action:'revise',comment:'x'.repeat(2001)}))
  files.set('workshop/queue.json','second')
  await assert.rejects(api.act(request))
  queue.readonly=true
  await api.load()
  await assert.rejects(api.act(request))
  queue.readonly=false
  await api.load()
  connected=false
  await assert.rejects(api.act(request))
  connected=true
  hub.inspect=async()=>({private:false})
  await assert.rejects(api.act(request))
  assert.equal(actions.length,0)
})

test('a pending pause survives a reload and leaves the decision on the PC',async()=>{
  const {hub,actions}=fixture()
  const api=queueClient(hub)
  await api.load()
  await api.act({action:'pauseAll'})
  const state=await api.load()
  assert.equal(state.paused,false)
  assert.equal(state.pendingPause,true)
  await assert.rejects(api.act({action:'pauseAll'}))
  assert.equal(actions.length,1)
})

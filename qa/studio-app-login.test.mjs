import test from 'node:test'
import assert from 'node:assert/strict'
import {appKey, appRepo, approveApp, credentials, deviceLogin} from '../docs/development-center/github-app.mjs'
import {github} from '../docs/development-center/sync.mjs'

const repo='test/refs', appId='first', now=10_000_000
const pair=n=>({access_token:'ghu_'+String(n).repeat(36),refresh_token:'ghr_'+String(n).repeat(76),expires_in:28800,refresh_token_expires_in:15897600})
function setup(age=28800){
  let stored={repo,appId,key:JSON.stringify(credentials(pair(1),now-age*1000))},calls=0,tail=Promise.resolve()
  const deps={now:()=>now,read:async()=>stored,save:async v=>{stored=v},lock:f=>{const p=tail.then(f);tail=p.catch(()=>{});return p},
    send:async data=>{calls++;assert.deepEqual(data,{action:'refresh',refresh_token:pair(1).refresh_token});return pair(2)}}
  return {make:()=>appKey({repo,appId},deps),current:()=>stored,set:value=>{stored=value},calls:()=>calls,deps}
}
test('a previously approved browser opens directly, different repository denied',async()=>{
  const s=setup(100),get=s.make()
  assert.equal(await get(repo),pair(1).access_token)
  await assert.rejects(get('unknown/other'))
  assert.equal(s.calls(),0)
})
test('two tabs and concurrent file reads only rotate the same token once',async()=>{
  const s=setup(),first=s.make(),second=s.make()
  assert.deepEqual(await Promise.all([first(repo),first(repo),second(repo)]),Array(3).fill(pair(2).access_token))
  assert.equal(s.calls(),1)
  assert.equal(JSON.parse(s.current().key).refresh,pair(2).refresh_token)
  assert.equal(await s.make()(repo),pair(2).access_token)
})
test('offline, expired, replaced and disconnected sessions never become new logins',async()=>{
  const s=setup(),saved=s.current()
  s.deps.send=async()=>{throw Error('offline')}
  await assert.rejects(s.make()(repo),/offline/)
  assert.equal(s.current(),saved)
  s.set(null);await assert.rejects(s.make()(repo))
  s.set({...saved,appId:'replacement'});await assert.rejects(s.make()(repo))
  const old=setup(15897610)
  await assert.rejects(old.make()(repo),e=>e.status===401)
  assert.equal(old.calls(),0)
})
test('access refusal can refresh once, never retry a write or a PAT automatically',async()=>{
  const s=setup(1),sent=[]
  const request=async (url,opts)=>{sent.push(opts.headers.Authorization);return new Response('{}',{status:401})}
  await assert.rejects(github(repo,s.make(),request).call('/test'),e=>e.status===401)
  assert.deepEqual(sent,[1,2].map(n=>'Bearer '+pair(n).access_token))
  sent.length=0
  await assert.rejects(github(repo,s.make(),request).call('/test','POST',{}))
  await assert.rejects(github(repo,'example',request).call('/test'))
  assert.equal(sent.length,2)
})
test('permanent rejection requests a fresh login without returning secrets',async()=>{
  const s=setup()
  s.deps.send=async()=>({error:'bad_refresh_token',error_description:pair(1).refresh_token})
  await assert.rejects(s.make()(repo),e=>e.status===401&&!e.message.includes(pair(1).refresh_token))
  for(const v of [{}, {...pair(1),refresh_token:null},{...pair(1),expires_in:0},{...pair(1),expires_in:Infinity}]){
    assert.throws(()=>credentials(v,now))
  }
})
test('poll respects GitHub interval, slow_down and user cancellation',async()=>{
  const start={user_code:'ABCD-EFGH',device_code:'a'.repeat(40),interval:6,expires_in:900}
  const controller=new AbortController(),waits=[],selected=[]
  const replies=[start,{error:'authorization_pending'},{error:'slow_down',interval:11},pair(2)]
  const run=()=>deviceLogin(code=>selected.push(code),controller.signal,{send:async()=>replies.shift(),wait:async ms=>{waits.push(ms)}})
  assert.equal((await run()).access,pair(2).access_token)
  assert.deepEqual(waits,[6000,6000,11000]);assert.deepEqual(selected,[start.user_code])
  controller.abort();await assert.rejects(run(),e=>e.name==='AbortError')
})
test('cancel during the encrypted write rolls back only this new session before unlocking',async()=>{
  let row=null,locked=false,removed=false
  const cancel=new AbortController()
  const deps={
    inspect:async()=>({full_name:appRepo}),
    lock:async run=>{locked=true;try{return await run()}finally{locked=false}},
    read:async()=>row,
    save:async value=>{row=value;cancel.abort()},
    rollback:async id=>{assert.ok(locked);assert.equal(row.appId,id);row=null;removed=true}
  }
  await assert.rejects(approveApp(credentials(pair(1)),cancel.signal,()=>true,deps),e=>e.name==='AbortError')
  assert.equal(row,null);assert.ok(removed)
})

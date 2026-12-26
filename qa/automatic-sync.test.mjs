import test from 'node:test'
import assert from 'node:assert/strict'
import {foreground} from '../docs/development-center/live.mjs'
import {digest,memoryDriver,openWorkspace} from '../docs/development-center/workspace.mjs'
import {warmModels} from '../docs/development-center/studio.mjs'

test('reconnect and BFCache restore refresh immediately, never while hidden or stopped',async()=>{
  const doc=new EventTarget(),win=Object.assign(new EventTarget(),{setInterval,clearInterval})
  let n=0
  const run=foreground(()=>{n++},{doc,win,net:{onLine:true},now:()=>1200})
  try{
    await run.tick(true)
    win.dispatchEvent(new Event('online'))
    await Promise.resolve()
    assert.equal(n,2)
    doc.visibilityState='hidden'
    win.dispatchEvent(Object.assign(new Event('pageshow'),{persisted:true}))
    assert.equal(n,2)
    doc.visibilityState='visible'
    win.dispatchEvent(Object.assign(new Event('pageshow'),{persisted:true}))
    assert.equal(n,3)
  }finally{run.stop()}
  await Promise.resolve()
  win.dispatchEvent(new Event('online'))
  assert.equal(n,3)
})

test('Smart Sync with an open connection works before any workspace upload completes',async t=>{
  const ws=await openWorkspace({...memoryDriver(),name:'browser'})
  const bytes=new Blob(['synthetic model']),hash=await digest(bytes),sha='d'.repeat(40)
  const asset={architecture:'classic',id:'classic-adult-base',version:2,stage:'adult',variant:'base',
    status:'draft',clips:[],file:{sha256:hash,bytes:bytes.size}}
  const storage=new Map([['dragon-isles-reference-shelf',JSON.stringify({repo:'test/private',key:'fake'})]])
  const fake={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}
  for(const [name,value] of Object.entries({document:{visibilityState:'visible'},sessionStorage:fake,localStorage:fake})){
    const old=Object.getOwnPropertyDescriptor(globalThis,name)
    Object.defineProperty(globalThis,name,{value,configurable:true})
    t.after(()=>{if(old)Object.defineProperty(globalThis,name,old);else delete globalThis[name]})
  }
  const responses={
    '../../production/data/assets.json':{version:1,assets:[asset]},
    '../../production/data/architectures.json':{list:[{id:'classic'}]},
    '../../production/NOW.md':'',
    '':{private:true,permissions:{push:true},default_branch:'main'},
    '/git/ref/heads/main':{object:{sha:'commit'}},
    '/git/commits/commit':{tree:{sha:'tree'}},
    '/git/trees/tree?recursive=1':{tree:[{type:'blob',path:'files/'+hash+'.glb',sha}]}
  }
  let downloads=0
  t.mock.method(globalThis,'fetch',async (url,opt)=>{
    assert.equal(opt.method||'GET','GET')
    const path=String(url).replace('https://api.github.com/repos/test/private','')
    if(path==='/git/blobs/'+sha){downloads++;return new Response(bytes)}
    assert.ok(Object.hasOwn(responses,path),path)
    return Response.json(responses[path])
  })
  await warmModels(ws)
  assert.equal(downloads,1)
  assert.equal(await digest(await ws.file(hash)),hash)
  await warmModels(ws)
  assert.equal(downloads,1)
  assert.deepEqual(ws.rows(),[])
})

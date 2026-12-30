import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createECDH,createDecipheriv,createPublicKey,hkdfSync,randomBytes,verify} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {category,deliver,unseal,setup} from '../studio/development-center/push.mjs'
import {seal} from '../docs/development-center/notify.mjs'

test('Web Push seals subscriptions, authenticates and encrypts only a fixed category',async()=>{
  const k=setup(),ua=createECDH('prime256v1'),pub=ua.generateKeys(),auth=randomBytes(16)
  const sub={endpoint:'https://web.push.apple.com/example',keys:{auth:auth.toString('base64url'),p256dh:pub.toString('base64url')}}
  const sealed=await seal(sub,k.encryption)
  assert.ok(!JSON.stringify(sealed).includes('apple'))
  assert.deepEqual(unseal(sealed,k.decrypt),sub)
  assert.throws(()=>unseal({...sealed,iv:randomBytes(12).toString('base64')},k.decrypt))
  let sent=false
  await deliver(sub,k,'ideas',async(url,{headers,body,redirect})=>{
    sent=true
    assert.equal(redirect,'error')
    assert.equal(headers['Content-Encoding'],'aes128gcm')
    const [header,claims,sig]=headers.Authorization.slice(8).split(',')[0].split('.')
    assert.ok(verify('sha256',Buffer.from(header+'.'+claims),{key:createPublicKey(k.sign),dsaEncoding:'ieee-p1363'},Buffer.from(sig,'base64url')))
    assert.equal(JSON.parse(Buffer.from(claims,'base64url')).aud,url.origin)
    assert.equal(body.readUInt32BE(16),4096)
    const server=body.subarray(21,21+body[20])
    const ikm=hkdfSync('sha256',ua.computeSecret(server),auth,Buffer.concat([Buffer.from('WebPush: info\0'),pub,server]),32)
    const derive=(name,n)=>hkdfSync('sha256',ikm,body.subarray(0,16),'Content-Encoding: '+name+'\0',n)
    const decipher=createDecipheriv('aes-128-gcm',derive('aes128gcm',16),derive('nonce',12))
    decipher.setAuthTag(body.subarray(-16))
    assert.equal(Buffer.concat([decipher.update(body.subarray(86,-16)),decipher.final()]).toString(),'ideas\x02')
    assert.equal(headers.TTL,'300')
    return {ok:true}
  },new Date('2026-12-30T12:00:00Z'))
  assert.ok(sent)
  for(const endpoint of ['http://web.push.apple.com/','https://evil.example/','https://web.push.apple.com:9000/']){
    await assert.rejects(deliver({...sub,endpoint},k,'ideas',()=>assert.fail()),/unknown push provider/)
  }
  await assert.rejects(deliver(sub,k,'private comment',()=>assert.fail()),/invalid input/)
})

test('only questions, current owner reviews and unexpired deliveries qualify',async()=>{
  const {category,secondsLeft}=await import('../studio/development-center/push.mjs')
  const prefs={jobs:true,ideas:true,models:true}
  for(const state of ['review','question'])assert.equal(category({state,type:'thought',take:'Er dette riktig?'},prefs),'ideas')
  for(const state of ['working','waiting','idle','note','approved','done','failed'])assert.ok(!category({state},prefs))
  assert.equal(category({state:'waiting',needsOwner:true},prefs),'owner')
  assert.ok(!category({state:'waiting',needsOwner:true},{}))
  assert.ok(!category({state:'waiting',needsOwner:true,deleted:true},prefs))
  assert.ok(!category({state:'question',type:'thought',take:' '},prefs))
  assert.ok(!category({type:'thought',state:'review',take:'Svar'},{}))
  const d={type:'delivery',state:'waiting',url:'https://files.data.tripo3d.com/example.glb'}
  assert.equal(category(d,prefs),'delivery')
  assert.ok(!category({...d,expires:'2020-01-01'},prefs))
  assert.ok(!category({...d,state:'fetched'},prefs))
  assert.ok(!category({kind:'model',state:'ready'},prefs))
  for(const [at,seconds] of [['2026-12-30T05:59:59Z',0],['2026-12-30T06:00:00Z',300],
    ['2026-12-30T20:59:48Z',12],['2026-12-30T21:00:00Z',0],['2026-07-02T19:59:59Z',1],
    ['2026-07-02T20:00:00Z',0],['2026-07-02T05:00:00Z',300]])
    assert.equal(secondsLeft(new Date(at)),seconds,at)
})

test('the worker ignores late, unknown and completion pushes and opens only the owner queue',async()=>{
  const handlers={},scope='https://example.org/development-center/'
  let shown,opened,now='2026-12-30T11:00:00Z'
  const self={registration:{scope,showNotification:(title,opts)=>{shown=opts}},clients:{matchAll:async()=>[],openWindow:url=>opened=url},addEventListener:(name,fn)=>handlers[name]=fn}
  runInNewContext(readFileSync(new URL('../docs/development-center/studio-sw.js',import.meta.url),'utf8'),
    {self,URL,Date:class extends Date{constructor(){super(now)}}})
  for(const kind of ['done','failed','test','https://example.org/evil','ideas','model','delivery','owner']){
    let done;shown=null
    const waitUntil=p=>done=p
    handlers.push({data:{text:()=>kind},waitUntil})
    if(!['ideas','model','delivery','owner'].includes(kind)){assert.equal(shown,null);continue}
    assert.ok(shown.body&&!shown.body.includes('evil'))
    handlers.notificationclick({notification:{...shown,close(){}},waitUntil})
    await done
    assert.equal(opened,scope+'#nytt?venter')
  }
  for(now of ['2026-12-30T21:00:00Z','2026-07-02T04:59:59Z']){
    shown=null
    handlers.push({data:{text:()=>'owner'},waitUntil(){}})
    assert.equal(shown,null)
  }
})

test('The worker asks for a new copy only when the file has changed',()=>{
  const text=readFileSync(new URL('../docs/development-center/studio-sw.js',import.meta.url),'utf8')
  assert.match(text,/cache:'no-cache'/);assert.doesNotMatch(text,/no-store/,'no-store downloads every file on every visit')
})

test('one updating tab bypasses old validators, ordinary visits and the game stay untouched',async()=>{
  const handlers={},scope='https://example.org/development-center/',requests=[]
  const self={registration:{scope},addEventListener:(name,fn)=>handlers[name]=fn}
  runInNewContext(readFileSync(new URL('../docs/development-center/studio-sw.js',import.meta.url),'utf8'),
    {self,URL,fetch:async(r,options)=>requests.push([r.url,options.cache])})
  async function visit(path,id,mode='cors',to=''){
    let work
    handlers.fetch({request:{url:new URL(path,scope).href,method:'GET',mode},clientId:id,resultingClientId:to,respondWith:p=>{work=p}})
    await work
  }
  await visit('?studio=abcdef0123456789','old','navigate','new')
  await visit('app.mjs','new')
  await visit('style.css','ordinary')
  await visit('../game.mjs','new')
  await visit('https://api.github.com/','new')
  assert.deepEqual(requests.map(r=>r[1]),['reload','reload','no-cache'])
  await visit('./','new','navigate','later')
  await visit('app.mjs','later')
  assert.equal(requests.at(-1)[1],'no-cache')
})

test('local sender reads only open requests from the shared Studio queue',async()=>{
  const {pendingKinds}=await import('../studio/development-center/push.mjs')
  const row={id:'agent-help',task:'Trenger svar',state:'waiting',needsOwner:true,updated:new Date().toISOString(),who:'gpt'}
  const source=new Map([['agents/question.json',row],['agents/colleague.json',{...row,id:'helper',needsOwner:false}],
    ['workspace/thought/ask.json',{type:'thought',id:'ask',context:'oversikt',text:'Test',state:'question',take:'Svar?',updated:row.updated}]])
  const kinds=async()=>(await pendingKinds(source,p=>source.get(p))).map(x=>x.kind).filter(k=>k!=='model').sort()
  assert.deepEqual(await kinds(),['ideas','owner'])
  row.state='done'
  assert.deepEqual(await kinds(),['ideas'])
  const thought=source.get('workspace/thought/ask.json')
  thought.state='queued';thought.take=''
  source.set('workspace/reply/reply-test.json',{type:'reply',id:'reply-test',thought:'ask',sourceUpdated:row.updated,state:'question',take:'Svar?',by:'Claude',updated:row.updated})
  assert.deepEqual(await kinds(),['ideas'])
  thought.updated='2025-01-01T00:00:00.000Z'
  assert.deepEqual(await kinds(),[])
})

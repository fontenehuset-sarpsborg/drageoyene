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
    return {ok:true}
  })
  assert.ok(sent)
  for(const endpoint of ['http://web.push.apple.com/','https://evil.example/','https://web.push.apple.com:9000/']){
    await assert.rejects(deliver({...sub,endpoint},k,'ideas',()=>assert.fail()),/unknown push provider/)
  }
  await assert.rejects(deliver(sub,k,'private comment',()=>assert.fail()),/invalid input/)
})

test('Only selected events create a category',()=>{
  const prefs={jobs:true,ideas:true}
  for(const state of ['review','question'])assert.equal(category({state,type:'thought'},prefs),'ideas')
  for(const state of ['done','failed'])assert.equal(category({state},prefs),state)
  for(const state of ['working','waiting','idle','note','approved'])assert.ok(!category({state},prefs))
  assert.ok(!category({type:'thought',state:'review'},{}))
  assert.ok(!category({state:'failed'},{}))
  assert.ok(!category({state:'done',deleted:true},prefs))
})

test('Worker shows fixed copy and only opens Studio routes',async()=>{
  const handlers={},scope='https://example.org/development-center/'
  let shown,opened
  const self={registration:{scope,showNotification:(title,opts)=>{shown=opts}},clients:{matchAll:async()=>[],openWindow:url=>opened=url},addEventListener:(name,fn)=>handlers[name]=fn}
  runInNewContext(readFileSync(new URL('../docs/development-center/studio-sw.js',import.meta.url),'utf8'),{self,URL})
  for(const kind of ['ideas','done','failed','https://example.org/evil']){
    let done
    const waitUntil=p=>done=p
    handlers.push({data:{text:()=>kind},waitUntil})
    assert.ok(!shown.body.includes('evil'))
    handlers.notificationclick({notification:{...shown,close(){}},waitUntil})
    await done
    assert.equal(opened,scope+(kind==='ideas'?'#ideer?vis=svar':'#oversikt'))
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

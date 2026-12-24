import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {generateKeyPairSync,sign as nodeSign,createHash} from 'node:crypto'
import {statement,challenge,check,verdict,journey,contentHash,canonical,b64,unb64} from '../docs/development-center/approval.mjs'
import {judge,isGame,isControl} from '../studio/development-center/gate.mjs'
const rpId='example.github.io',origin='https://example.github.io',sha=x=>createHash('sha256').update(x).digest()
// A software authenticator. Real passkeys sign the same bytes.
function device(kind='ec'){
  const pair=kind==='ec'?generateKeyPairSync('ec',{namedCurve:'P-256'}):generateKeyPairSync('rsa',{modulusLength:2048}),id=b64(crypto.getRandomValues(new Uint8Array(16)))
  const key={id,publicKey:b64(pair.publicKey.export({type:'spki',format:'der'})),alg:kind==='ec'?-7:-257}
  return {key,async sign(s,{flags=5,host=rpId,from=origin,type='webauthn.get'}={}){
    const client=Buffer.from(JSON.stringify({type,challenge:b64(await challenge(s)),origin:from,crossOrigin:false})),data=Buffer.concat([sha(host),Buffer.from([flags,0,0,0,1])])
    return {...{key:key.id,publicKey:key.publicKey,alg:key.alg},data:b64(data),client:b64(client),signature:b64(nodeSign('sha256',Buffer.concat([data,sha(client)]),pair.privateKey))}
  }}
}
const owner=(...d)=>({rpId,origins:[origin],keys:d.map(x=>({...x.key}))}),v={id:'combat-b',lab:'combat',letter:'B',name:'B',note:'x',scope:'both',mechanic:{a:1},design:{b:2},stage:'prototype'}
const at=n=>new Date(Date.UTC(2026,11,25,10,n)).toISOString()
async function record(d,action,n,change={},how){const s=statement({action,lab:v.lab,version:v.id,content:await contentHash(v),at:at(n),...change});return {type:'approval',lab:v.lab,version:v.id,to:{approve:'approved'}[action]||action,comment:s.comment,updated:at(n),statement:s,proof:await d.sign(s,how)}}

test('A real signature is the owner, everything else is not',async()=>{
  const me=device(),ai=device(),o=owner(me),r=await record(me,'approve',1)
  assert.equal(await check(r,o),'owner');assert.equal(await check(await record(device('rsa'),'approve',1),owner()),'waiting')
  const rsa=device('rsa');assert.equal(await check(await record(rsa,'approve',1),owner(rsa)),'owner')
  assert.equal(await check(await record(ai,'approve',1),o),'waiting');assert.equal(await check({...r,proof:undefined},o),'unsigned')
  // An AI signs with its own key but claims the owner's key id.
  const fake=await record(ai,'approve',1);fake.proof.key=me.key.id;assert.equal(await check(fake,o),'invalid')
  for(const change of [{action:'ready'},{content:'0'.repeat(64)},{comment:'ja til alt'},{at:at(9)},{version:'combat-c'}])assert.equal(await check({...r,...change,statement:{...r.statement,...change}},o),'invalid',JSON.stringify(change))
  assert.equal(await check({...r,comment:'endret'},o),'invalid');assert.equal(await check({...r,version:'combat-c'},o),'invalid')
  for(const how of [{flags:1},{flags:0},{host:'evil.github.io'},{from:'https://evil.github.io'},{type:'webauthn.create'}])assert.equal(await check(await record(me,'approve',1,{},how),o),'invalid',JSON.stringify(how))
  for(const broken of [{},{signature:'AA'},{client:'!!'},{data:''}])assert.equal(await check({...r,proof:{...r.proof,...broken,...(Object.keys(broken).length?{}:{signature:b64(new Uint8Array(70))})}},o),'invalid')
})
test('DER signatures of every length are read correctly',async()=>{const d=device(),o=owner(d);for(let i=0;i<300;i++)assert.equal(await check(await record(d,'approve',1),o),'owner')})
test('An approval holds only for the exact version the owner saw',async()=>{
  const d=device(),o=owner(d),a=await record(d,'approve',1),r=await record(d,'ready',2)
  assert.equal((await verdict(v,[a],o)).status,'approved');assert.equal((await verdict(v,[a,r],o)).status,'ready');assert.equal((await verdict(v,[r],o)).status,'none')
  assert.deepEqual([(await verdict({...v,mechanic:{a:2}},[a,r],o))].map(x=>[x.status,x.problem]),[['none','changed']])
  assert.equal((await verdict({...v,stage:'integrated',updated:at(50)},[a],o)).status,'approved')
  assert.equal(canonical({b:1,a:{d:1,c:undefined}}),canonical({a:{d:1},b:1}))
})
test('Saying yes needs a signature, saying stop does not',async()=>{
  const d=device(),o=owner(d),a=await record(d,'approve',1)
  const stop={type:'approval',lab:'combat',version:v.id,to:'iteration',verdict:'withdrawn',updated:at(5)}
  assert.equal((await verdict(v,[a,stop],o)).status,'none');assert.equal((await verdict(v,[stop,a,await record(d,'approve',9)],o)).status,'approved')
  const claim={type:'approval',lab:'combat',version:v.id,to:'approved',verdict:'approved',updated:at(6)}
  const x=await verdict({...v,stage:'approved'},[claim],o);assert.deepEqual([x.status,x.problem],['none','unsigned'])
  assert.equal((await verdict(v,[await record(device(),'approve',1)],o)).problem,'waiting')
  const gone={...o,keys:[{...d.key,revoked:at(3)}]};assert.equal((await verdict(v,[a],gone)).status,'approved');assert.equal((await verdict(v,[await record(d,'approve',4)],gone)).status,'none')
})
test('Tests and reviews are evidence and never the owner',async()=>{
  const now=await contentHash(v),e=(kind,more={})=>({version:v.id,kind,by:'Claude',at:at(1),result:'pass',content:now,...more}),o=owner(device())
  const j=await journey({...v,stage:'integrated'},{evidence:[e('auto'),e('technical'),e('approved'),e('ready')],owner:o}),done=j.steps.filter(s=>s.state==='done').map(s=>s.id)
  assert.deepEqual(done,['idea','prototype','auto','technical','manual']);assert.equal(j.steps[2].who,'Claude')
  const old=await journey(v,{evidence:[e('auto',{content:'0'.repeat(64)}),e('technical',{result:'fail'})],owner:o});assert.deepEqual(old.steps.slice(2,4).map(s=>s.state),['todo','fail'])
})
test('GitHub stops changes to the frozen game without a fresh signature',async()=>{
  const d=device(),o=owner(d),game=['docs/game.mjs'],ready=await record(d,'ready',1),fix=await record(d,'gamefix',2,{version:'fix-1',comment:'Krasj ved start'});fix.version='fix-1'
  assert.equal((await judge({files:['docs/development-center/app.mjs','qa/x.mjs','README.md'],owner:o})).ok,true)
  assert.equal((await judge({files:game,owner:o})).ok,false);assert.equal((await judge({files:game,owner:owner(),after:[ready]})).ok,false)
  assert.equal((await judge({files:game,owner:o,after:[ready]})).ok,true);assert.equal((await judge({files:game,owner:o,after:[fix]})).ok,true)
  assert.equal((await judge({files:game,owner:o,before:[ready],after:[ready]})).ok,false,'an old signature opened the game again')
  assert.equal((await judge({files:game,owner:o,after:[await record(d,'approve',1),null,{},await record(device(),'ready',1)]})).ok,false)
  for(const p of ['docs/lab/arena/rules.mjs','docs/sw.js','src/lab/arena/app.ts','supabase/config.toml','index.html','docs/development-center.js'])assert.ok(isGame(p),p)
  for(const p of ['docs/development-center/a.mjs','src/devcenter/viewer.ts','studio/x','approvals/a.json'])assert.ok(!isGame(p),p)
  assert.ok(isControl('.github/workflows/frozen-game.yml')&&isControl('studio/development-center/owner-keys.json')&&!isControl('docs/development-center/app.mjs'))
})
test('The repository holds only public halves, and no AI writes the owner\'s steps',()=>{
  const read=f=>JSON.parse(readFileSync(new URL('../studio/development-center/'+f,import.meta.url),'utf8')),keys=read('owner-keys.json').keys
  for(const k of keys){assert.deepEqual(Object.keys(k).filter(x=>!['id','publicKey','alg','label','added','revoked'].includes(x)),[]);assert.ok(unb64(k.publicKey).length>80)}
  for(const e of read('evidence.json').evidence){assert.ok(['auto','technical'].includes(e.kind));assert.match(e.content,/^[0-9a-f]{64}$/);assert.ok(e.by&&!/eier/i.test(e.by))}
})

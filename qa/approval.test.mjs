import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,mkdtempSync,writeFileSync,mkdirSync,rmSync,symlinkSync} from 'node:fs'
import {execFileSync,spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {readChange} from '../docs/development-center/release.mjs'
import {generateKeyPairSync,sign as nodeSign,createHash} from 'node:crypto'
import {statement,statementId,challenge,check,verdict,journey,contentHash,canonical,b64,unb64,isGame,isControl,changeHash} from '../docs/development-center/approval.mjs'
import {judge,changes,merged,readSide} from '../studio/development-center/gate.mjs'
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
const next=async(d,r,action,n,change={})=>record(d,action,n,{previous:await statementId(r.statement),clears:r.statement.clears,...change})
test('An approval holds only for the exact version the owner saw',async()=>{
  const d=device(),o=owner(d),a=await record(d,'approve',1),r=await next(d,a,'ready',2),z=await next(d,r,'integrated',3)
  assert.equal((await verdict(v,[a],o)).status,'approved');assert.equal((await verdict(v,[a,r],o)).status,'ready');assert.equal((await verdict(v,[z,r,a],o)).status,'integrated')
  assert.equal((await verdict(v,[r],o)).status,'none');assert.equal((await verdict(v,[a,await record(d,'ready',2)],o)).status,'approved','a loose signature jumped a step')
  assert.deepEqual([(await verdict({...v,mechanic:{a:2}},[a,r],o))].map(x=>[x.status,x.problem]),[['none','changed']])
  // Fields that do not exist yet, such as model files, are covered too.
  assert.equal((await verdict({...v,files:[{hash:'f'.repeat(64),ext:'glb'}]},[a,r],o)).status,'none')
  assert.equal((await verdict({...v,stage:'integrated',updated:at(50)},[a],o)).status,'approved')
  const e={...v,engine:'old'},ea=await record(d,'approve',1,{content:await contentHash(e)});assert.equal((await verdict(e,[ea],o,'new')).problem,'engine');assert.equal((await verdict(e,[ea],o,'old')).problem,null)
  assert.equal(canonical({b:1,a:{d:1,c:undefined}}),canonical({a:{d:1},b:1}))
})
test('Saying yes needs a signature, saying stop does not, and no clock can undo it',async()=>{
  const d=device(),o=owner(d),a=await record(d,'approve',1),stop=(id,n,verdict='withdrawn')=>({type:'approval',id,lab:'combat',version:v.id,from:'approved',to:'iteration',verdict,updated:at(n)})
  for(const n of [0,5]){const s=stop('approval-1',n);assert.equal((await verdict(v,[a,s],o)).status,'none','a withdrawal from a slow clock was ignored');assert.deepEqual((await verdict(v,[a,s],o)).stops,['approval-1'])}
  assert.equal((await verdict(v,[await record(d,'approve',99999),stop('approval-1',1)],o)).status,'none','a future date outlived a no')
  const again=await record(d,'approve',2,{clears:['approval-1']});assert.equal((await verdict(v,[a,stop('approval-1',1),again],o)).status,'approved');assert.equal((await verdict(v,[again,stop('approval-1',1),stop('approval-2',1)],o)).status,'none')
  const no=stop('approval-3',1,'rejected');assert.equal((await verdict(v,[no],o)).status,'rejected');assert.equal((await verdict(v,[no,{...stop('approval-4',2,'reopened'),clears:['approval-3']}],o)).status,'none')
  assert.equal((await verdict(v,[a,no,{...stop('approval-4',2,'reopened'),clears:['approval-3']}],o)).status,'none','reopening revived an old approval')
  const claim={type:'approval',lab:'combat',version:v.id,to:'approved',verdict:'approved',updated:at(6)}
  const x=await verdict({...v,stage:'approved'},[claim],o);assert.deepEqual([x.status,x.problem],['none','unsigned'])
  assert.equal((await verdict(v,[await record(device(),'approve',1)],o)).problem,'waiting');assert.equal((await verdict(v,[await record(device(),'approve',1),stop('approval-9',2)],o)).problem,null,'a withdrawn signature still promised to count')
  const gone={...o,keys:[{...d.key,revoked:at(3)}]};assert.deepEqual([(await verdict(v,[a],gone))].map(x=>[x.status,x.problem]),[['none','revoked']])
})
test('Tests and reviews are evidence and never the owner',async()=>{
  const now=await contentHash(v),e=(kind,more={})=>({version:v.id,kind,by:'Claude',at:at(1),result:'pass',content:now,...more}),o=owner(device())
  const j=await journey({...v,stage:'integrated'},{evidence:[e('auto'),e('technical'),e('approved'),e('ready')],owner:o}),done=j.steps.filter(s=>s.state==='done').map(s=>s.id)
  assert.deepEqual(done,['idea','prototype','auto','technical','manual']);assert.equal(j.steps[2].who,'Claude')
  const old=await journey(v,{evidence:[e('auto',{content:'0'.repeat(64)}),e('technical',{result:'fail'})],owner:o});assert.deepEqual(old.steps.slice(2,4).map(s=>s.state),['todo','fail'])
})
const file=(path,to='100644 b',from='100644 a')=>({path,from,to}),release=async(d,files,change={})=>{const s=statement({action:'release',lab:'game',version:'pr-7',content:await changeHash(files),comment:'ok',at:at(1),...change});return {lab:'game',version:'pr-7',comment:'ok',statement:s,proof:await d.sign(s)}}
test('GitHub opens the frozen game for one exact change only',async()=>{
  const d=device(),o=owner(d),game=[file('docs/game.mjs')],yes=await release(d,game),ask=(files,after=[],more={})=>judge({files,owner:o,after,...more})
  assert.equal((await ask([file('docs/development-center/app.mjs'),file('qa/x.mjs'),file('README.md'),file('approvals/pr-7.json','100644 n','')])).ok,true)
  assert.equal((await ask(game)).ok,false);assert.equal((await ask(game,[yes])).ok,true);assert.equal((await judge({files:game,owner:owner(),after:[yes]})).ok,false)
  // The same signature for anything else: other content, one more file, a changed mode.
  for(const other of [[file('docs/game.mjs','100644 c')],[...game,file('supabase/config.toml')],[file('docs/game.mjs','120000 b')],[file('docs/sw.js')]])assert.equal((await ask(other,[yes])).ok,false)
  assert.equal((await ask([...game,file('docs/development-center/app.mjs')],[yes])).ok,true)
  assert.equal((await ask(game,[yes],{before:[yes]})).ok,false,'an old signature opened the game again')
  const ready=await release(d,game,{action:'ready'});assert.equal((await ask(game,[ready,null,{},await release(device(),game)])).ok,false)
  assert.equal((await judge({files:game,owner:{...o,keys:[{...d.key,revoked:at(9)}]},after:[yes]})).ok,false)
  let deep={};for(let i=0;i<9000;i++)deep={a:deep};assert.equal((await ask(game,[{statement:deep},yes],{before:[{statement:deep}]})).ok,true,'one unreadable file stopped everything')
})
test('The approval system cannot be loosened without the owner',async()=>{
  const d=device(),o=owner(d)
  for(const p of ['.github/workflows/frozen-game.yml','.github/workflows/new.yml','studio/development-center/gate.mjs','docs/development-center/owner-keys.json','docs/development-center/approval.mjs','docs/development-center/labs/approval-panel.mjs','docs/development-center/changes.mjs']){
    assert.ok(isControl(p),p);assert.equal((await judge({files:[file(p)],owner:o})).ok,false,p);assert.equal((await judge({files:[file(p)],owner:owner()})).warn,true)}
  assert.equal((await judge({files:[file('studio/development-center/gate.mjs')],owner:{...o,keys:[{...d.key,revoked:at(1)}]}})).ok,false,'a lost phone opened the approval system')
  assert.equal((await judge({files:[file('approvals/old.json','')],owner:o})).ok,false,'an old approval was removed');assert.equal((await judge({files:[file('approvals/old.json')],owner:o})).ok,false)
  for(const p of ['docs/lab/arena/rules.mjs','docs/sw.js','src/lab/arena/app.ts','supabase/config.toml','index.html','docs/development-center.js','package.json','_config.yml','CNAME','404.html','schema.sql','studio/build-bloodline.cjs','docs/ny.md'])assert.ok(isGame(p),p)
  for(const p of ['docs/development-center/a.mjs','src/devcenter/viewer.ts','studio/development-center/x','approvals/a.json','AGENTS.md','PROJECT-STATUS.md'])assert.ok(!isGame(p),p)
})
test('The control reads a real merge, and the portal computes the same code',async()=>{
  const dir=mkdtempSync(path.join(tmpdir(),'gate-')),git=(...a)=>execFileSync('git',['-c','user.name=t','-c','user.email=t@t','-C',dir,...a],{encoding:'utf8'}).trim(),put=(p,t)=>{mkdirSync(path.dirname(path.join(dir,p)),{recursive:true});writeFileSync(path.join(dir,p),t)},was=process.cwd()
  try{
    git('init','-qb','main');put('docs/a.mjs','1');put('docs/b.mjs','1');put('docs/æ ø.txt','1');git('add','-A');git('commit','-qm','a');const start=git('rev-parse','HEAD')
    put('docs/b.mjs','fixed');git('commit','-qam','fix');const main=git('rev-parse','HEAD')
    git('checkout','-qb','pr',start);put('docs/a.mjs','2');rmSync(path.join(dir,'docs/æ ø.txt'));symlinkSync('/etc/passwd',path.join(dir,'docs/link'));put('approvals/x.json','{"a":1}');put('approvals/bad.json','{');git('add','-A');git('commit','-qm','b');const head=git('rev-parse','HEAD')
    process.chdir(dir);const tree=merged(main,head),list=changes(main,tree);assert.deepEqual(list.map(f=>f.path).sort(),['approvals/bad.json','approvals/x.json','docs/a.mjs','docs/link','docs/æ ø.txt']);assert.match(list.find(f=>f.path==='docs/link').to,/^120000/);assert.deepEqual(readSide(tree),[null,{a:1}])
    const answer=x=>new Response(JSON.stringify(x)),ls=t=>git('ls-tree','-r','-z',t).split('\0').filter(Boolean).map(l=>{const [i,p]=l.split('\t'),[mode,type,sha]=i.split(' ');return {path:p,mode,type,sha}})
    const seen=await readChange(7,async url=>{const p=url.split('/drageoyene')[1];return p==='/pulls/7'?answer({title:'t',user:{login:'x'},mergeable:true,merge_commit_sha:'m',base:{ref:'main'},head:{sha:head}}):p==='/git/ref/heads/main'?answer({object:{sha:main}}):p==='/git/commits/m'?answer({tree:{sha:tree}}):p.startsWith('/git/commits/')?answer({tree:{sha:git('rev-parse',main+'^{tree}')}}):answer({tree:ls(p.match(/trees\/(\w+)/)[1])})})
    assert.equal(seen.code,await changeHash(list));assert.equal(seen.game,3)
    // A branch that is behind and silently brings an old fix back shows up.
    git('checkout','-q','pr');git('merge','-q','--no-edit','-s','ours',main);const undo=git('rev-parse','HEAD');assert.ok(changes(main,merged(main,undo)).some(f=>f.path==='docs/b.mjs'))
    const run=spawnSync(process.execPath,[new URL('../studio/development-center/gate.mjs',import.meta.url).pathname,'x','y'],{cwd:dir});assert.notEqual(run.status,0)
  }finally{process.chdir(was);rmSync(dir,{recursive:true,force:true})}
})
test('The repository holds only public halves, and no AI writes the owner\'s steps',()=>{
  const read=f=>JSON.parse(readFileSync(new URL('../'+f,import.meta.url),'utf8')),keys=read('docs/development-center/owner-keys.json').keys
  for(const k of keys){assert.deepEqual(Object.keys(k).filter(x=>!['id','publicKey','alg','label','added','revoked'].includes(x)),[]);assert.ok(unb64(k.publicKey).length>80)}
  for(const e of read('studio/development-center/evidence.json').evidence){assert.ok(['auto','technical'].includes(e.kind));assert.match(e.content,/^[0-9a-f]{64}$/);assert.ok(e.by&&!/eier/i.test(e.by))}
})

// ---- The owner's yes or no from the phone ----------------------------------
import {carry,decline,summary,tests,project} from '../docs/development-center/changes.mjs'
function hubFor(change={}){
  const g={head:'h1',main:'m1',state:'clean',log:[],parents:new Map([['h1',['m1']]]),gate:'success',...change}
  g.call=async(path,method='GET',body)=>{
    g.log.push(method+' '+path.split('?')[0])
    if(g.before)await g.before(g,method,path)
    if(path==='/pulls/7'&&method==='GET')return {state:g.closed?'closed':'open',merged:false,mergeable_state:g.state,head:{sha:g.head,ref:'claude/x',repo:{full_name:g.from||project}}}
    if(path==='/git/ref/heads/main')return {object:{sha:g.main}}
    if(path.endsWith('/update-branch')){assert.equal(body.expected_head_sha,g.head);g.parents.set('h2',g.sneak?['evil',g.main]:[g.head,g.main]);g.head='h2';g.state='clean';return {}}
    if(path.startsWith('/git/commits/'))return {parents:g.parents.get(path.slice(13)).map(sha=>({sha}))}
    if(path.startsWith('/contents/')&&method==='GET'){if(g.old)return {sha:'old'};throw Object.assign(Error('x'),{status:404})}
    if(path.startsWith('/contents/')){g.put=JSON.parse(Buffer.from(body.content,'base64'));g.sha=body.sha;const parent=g.head;g.head='h3';return {commit:{sha:'h3',parents:[{sha:parent}]}}}
    if(path.includes('/check-runs'))return {check_runs:[{id:1,name:'owner-approval',status:'completed',conclusion:'failure'},{id:2,name:'owner-approval',status:'completed',conclusion:g.gate}]}
    if(path.endsWith('/merge')){if(g.refuse)throw Object.assign(Error('x'),{status:g.refuse});assert.equal(body.sha,g.head);g.merged=true;return {merged:true}}
    return {}
  }
  g.go=(record={ok:'æøå'},code='c')=>carry(g,{number:7,head:'h1',code:'c'},record,{read:async()=>({head:g.head,code:g.now||code}),pause:async()=>{},patience:8});return g
}
test('A yes merges exactly what the owner saw',async()=>{
  let g=hubFor();await g.go();assert.ok(g.merged);assert.deepEqual(g.put,{ok:'æøå'})
  g=hubFor({state:'behind'});await g.go();assert.ok(g.merged);assert.equal(g.head,'h3')
  g=hubFor({old:true});await g.go();assert.equal(g.sha,'old')
  g=hubFor();await g.go(null);assert.ok(g.merged);assert.equal(g.put,undefined,'an ordinary change needs no signature')
})
test('Anything that moves underway stops the yes',async()=>{
  for(const [why,change] of Object.entries({pushed:{head:'h9'},sneaked:{state:'behind',sneak:true},content:{now:'other'},locked:{gate:'failure'},closed:{closed:true},foreign:{from:'x/y'},busy:{refuse:405},
    late:{before:(g,m,p)=>{if(m==='PUT'&&p.startsWith('/contents/'))g.head='evil'}},after:{before:(g,m,p)=>{if(p.includes('/check-runs')&&g.head==='h3')g.head='evil'}}})){
    const g=hubFor(change);await assert.rejects(g.go(),undefined,why);assert.ok(!g.merged,why)}
  const g=hubFor({refuse:403});await assert.rejects(g.go(),e=>e.open===true)
})
test('A no closes the change and says why',async()=>{const g=hubFor();await decline(g,{number:7},'For mørk\n# x');assert.deepEqual(g.log.slice(1),['POST /issues/7/comments','PATCH /pulls/7'])})
test('The list speaks plainly',()=>{
  assert.equal(summary('# Tittel\n\nKort **om** [dette](http://x).\n\n- a'),'Kort om dette.');assert.equal(summary(null),'');assert.equal(summary('<!-- a -->\n\n| a |'),'')
  const r=(id,status,conclusion,name='portal')=>({id,name,status,conclusion});assert.equal(tests([r(1,'completed','failure'),r(2,'completed','success')])[0],'actual');assert.equal(tests([r(1,'completed','success'),r(2,'completed','failure','x')])[0],'blocked');assert.equal(tests([r(1,'in_progress')])[0],'review');assert.equal(tests([r(1,'completed','failure','owner-approval')])[0],'unverified')
})

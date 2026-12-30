import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as Game from '../docs/lab/arena/rules.mjs'
import {autoTurn,createEngine,measure,dice,autoFight} from '../docs/development-center/combat/engine.mjs'
import * as C from '../docs/development-center/combat/config.mjs'
import {openWorkspace,memoryDriver,clean,foreign,merge,digest,filePath,recordPath} from '../docs/development-center/workspace.mjs'
import {github,sync} from '../docs/development-center/sync.mjs'
import {developmentBrief,library,categories} from '../docs/development-center/brief.mjs'
import {labs,tabs} from '../docs/development-center/labs/registry.mjs'
import {versionsOf,nextLetter,forSync} from '../docs/development-center/labs/versions.mjs'
import {existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'

test('Existing Combat equals the shipped game, turn by turn',()=>{
  let turns=0
  for(let k=0;k<60;k++){
    const r=dice(k),three=()=>[...Game.ids].sort(()=>r()-.5).slice(0,3),team=three(),foes=three(),c=C.shippedConfig(),slot=id=>({id,level:1,hp:100,attack:100})
    c.pattern=k%3;c.team=team.map(slot);c.foes=foes.map(slot)
    const E=createEngine(c);let a=Game.start(team,k%3,foes),b=E.begin()
    assert.deepEqual(b,a)
    while(a.winner===null){
      const move={actor:Math.floor(r()*3),target:Math.floor(r()*3),move:Game.allMoves[Math.floor(r()*5)]},x=Game.preview(a,move),y=E.preview(b,move)
      assert.deepEqual(y,x);assert.deepEqual(E.intent(b),Game.intent(a))
      if(x){a=x.after;b=y.after;turns++}
    }
  }
  assert.ok(turns>700)
})
test('Every combat setting changes the fight it describes',()=>{
  const c=C.shippedConfig(),base=createEngine(c),u=E=>E.begin().teams
  c.team[0]={id:'ember',level:11,hp:200,attack:50};c.foeHp=150;c.rules.startFocus=3
  const E=createEngine(c),b=u(base),n=u(E)
  assert.equal(n[0][0].max,Math.round(b[0][0].max*1.54*2));assert.equal(n[0][0].attack,Math.round(b[0][0].attack*1.48*.5))
  assert.equal(n[1][0].max,Math.round(b[1][0].max*1.5));assert.equal(n[0][0].focus,3)
  const hit=(rules,config={})=>-createEngine({...C.shippedConfig(),...config,rules:{...C.shippedConfig().rules,startFocus:3,...rules}}).preview(createEngine({...C.shippedConfig(),...config,rules:{startFocus:3}}).begin(),{actor:0,target:0,move:'skill'}).beats[0].events.find(e=>e.delta<0&&!e.upkeep).delta
  assert.ok(hit({strong:2.5})>hit({}))
  // Every rule must change how some whole fight goes, or it is a dead slider.
  const story=(rules,n)=>{const ids=C.dragons.slice(n).concat(C.dragons.slice(0,n)),E=createEngine({...C.shippedConfig(),team:ids.slice(0,3).map(id=>({id})),foes:ids.slice(3,6).map(id=>({id})),mind:'smart',rules:{...C.shippedConfig().rules,...rules}}),r=dice(n);let s=E.begin(),out='';for(let i=0;i<70&&s.winner===null;i++){s=E.preview(s,autoTurn(E,s,r,.6).beats[0]).after;out+=JSON.stringify(s)}return out}
  for(const [id,,lo,hi,,now] of C.ruleFields)if(id!=='steam')assert.ok([0,1,2,3,4,5,6,7,8,9,10].some(n=>[lo,hi].some(x=>x!==now&&story({[id]:x},n)!==story({},n))),id+' does nothing')
  const burst=steam=>{const E=createEngine({...C.shippedConfig(),rules:{...C.shippedConfig().rules,startFocus:3,steam}}),one=E.preview(E.begin(),{actor:1,target:0,move:'mark'}).after,hit=E.preview(one,{actor:0,target:0,move:'skill'}).beats[0];assert.equal(hit.combo,'Steam Burst');return hit.events.find(e=>e.delta<0&&!e.upkeep).delta}
  assert.ok(burst(3)<burst(1))
  assert.ok(hit({},{species:{ember:{moves:{skill:{power:3}}}}})>hit({})*2)
  const water=createEngine({...C.shippedConfig(),species:{ember:{elements:['Water']}}});assert.deepEqual([...water.book.ember.elements],['Water'])
  assert.equal(createEngine({...C.shippedConfig(),species:{ember:{moves:{ultimate:{cost:1}}}}}).legal(createEngine().begin(),{actor:0,target:0,move:'ultimate'}),true)
  for(const [mind] of C.minds.slice(1)){const s=createEngine({...C.shippedConfig(),mind});assert.ok(s.preview(s.begin(),{actor:0,target:0,move:'attack'}).beats.length)}
  // Overrides must never leak into the shipped tables.
  assert.equal(createEngine().profile('ember').moves.skill.power,Game.profile('ember').moves.skill.power)
})
test('Duels, odd seats and extreme numbers finish',async()=>{
  for(const [team,foes] of [[[{id:'umbra'},null,null],[null,{id:'fern'},null]],[[null,null,{id:'wraith'}],[{id:'ember'},{id:'brook'},null]]]){
    const E=createEngine({...C.shippedConfig(),team,foes}),s=E.begin()
    assert.equal(s.teams[0].filter(u=>u.hp).length,team.filter(Boolean).length);assert.equal(s.teams[1].filter(u=>u.hp).length,foes.filter(Boolean).length)
    assert.notEqual(autoFight(E,4).winner,null)
  }
  const r=await measure({...C.shippedConfig(),foeAttack:400,foeHp:400,mind:'smart'},8);assert.equal(r.losses,8)
})
test('Broken presets fall back to the game instead of failing',()=>{
  assert.deepEqual(C.readConfig(null),C.shippedConfig());assert.deepEqual(C.readConfig(C.shippedConfig()),C.shippedConfig())
  const odd=C.readConfig({team:[{id:'ember',level:900,hp:-4},{id:'ember'},'x'],foes:[null,null,null],rules:{critical:'9',maxTurns:1e9},species:{ghost:{hp:1},ember:{elements:['Fire','Gold'],moves:{skill:{power:99},evil:{power:1}}}},mind:'__proto__'})
  assert.equal(new Set(odd.team.map(s=>s.id)).size,3);assert.equal(odd.team[0].level,20);assert.ok(odd.foes.some(Boolean));assert.equal(odd.rules.critical,1.25);assert.equal(odd.rules.maxTurns,60)
  assert.deepEqual(odd.species,{ember:{elements:['Fire'],moves:{skill:{power:4}}}});assert.equal(odd.mind,'game');createEngine(odd)
  assert.deepEqual(C.readDesign({layout:'x'}),C.shippedDesign())
  const [a,b,c]=C.seeds();assert.deepEqual(C.changes(a.mechanic,c.mechanic),[]);assert.ok(C.changes(a.mechanic,b.mechanic).length>4);assert.deepEqual(C.designChanges(a.design,b.design),[]);assert.equal(C.designChanges(a.design,c.design).length,3)
})

const picture=(n,name='bilde '+n)=>({title:name,file:{hash:'',ext:'png',name:name+'.png',bytes:3},categories:['Visual Design'],tags:[],labs:['combat'],priority:2,status:'New',pins:[]})
async function add(ws,n,more={}){const blob=new Blob([String(n)]),hash=await ws.addFile(blob),p=picture(n);return ws.save('ref',{...p,...more,file:{...p.file,hash}})}
test('One file serves many labs, and unused files are swept',async()=>{
  const ws=await openWorkspace(memoryDriver()),a=await add(ws,1,{labs:['combat','ui']}),b=await add(ws,1,{title:'samme fil'})
  assert.equal(a.file.hash,b.file.hash);assert.equal((await ws.sweep(-1)),0)
  await ws.remove(b.id);assert.equal(await ws.sweep(-1),0);await ws.remove(a.id);assert.equal(await ws.sweep(),0,'new files are spared');assert.equal(await ws.sweep(-1),1);assert.equal(await ws.file(a.file.hash),null)
  assert.equal(a.file.hash,await digest(new Blob(['1'])))
})
test('Records from outside are checked before use',()=>{
  const good={type:'ref',id:'ref-1',updated:'2026-01-01',title:'x',file:{hash:'a'.repeat(64),ext:'png'}}
  assert.equal(clean(good).priority,2);assert.equal(foreign(clean({...good,type:'evil'})),true);assert.equal(clean({...good,type:'../evil'}),null);assert.equal(clean({...good,id:'../x'}),null)
  assert.equal(clean({...good,file:{hash:'../../x',ext:'png'}}),null);assert.equal(clean({...good,thumb:'javascript:alert(1)'}).thumb,undefined);assert.equal(clean({...good,thumb:'data:image/svg+xml;base64,AAAA'}).thumb,undefined)
  assert.deepEqual(merge({updated:'2',a:1},{updated:'1',a:2}),{record:{updated:'2',a:1},lost:{updated:'1',a:2}})
})

// A small private GitHub: blobs, trees, commits and one branch.
function fakeGitHub({isPrivate=true,empty=true}={}){
  const g={blobs:new Map(),trees:new Map(),commits:new Map(),head:null,n:0,log:[],before:null}
  const id=()=>(++g.n).toString(16).padStart(40,'0'),answer=(status,body)=>new Response(JSON.stringify(body),{status})
  const put=text=>{const s=createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0'+text).digest('hex');g.blobs.set(s,text);return s}
  const seed=files=>{const t=id();g.trees.set(t,files);const c=id();g.commits.set(c,{tree:t,parent:g.head});g.head=c}
  if(!empty)seed(new Map())
  g.files=()=>g.head?g.trees.get(g.commits.get(g.head).tree):new Map()
  g.read=path=>g.blobs.get(g.files().get(path))
  g.request=async(url,o={})=>{
    const path=url.replace('https://api.github.com/repos/o/r',''),method=o.method||'GET',body=o.body?JSON.parse(o.body):null
    g.log.push(method+' '+path);assert.equal(o.headers.Authorization,'Bearer key')
    if(path==='')return answer(200,{private:isPrivate,permissions:{push:true},default_branch:'main',full_name:'o/r'})
    if(path==='/git/ref/heads/main')return g.head?answer(200,{object:{sha:g.head}}):answer(409,{})
    if(path.startsWith('/git/commits/'))return answer(200,{tree:{sha:g.commits.get(path.slice(13)).tree}})
    if(path.startsWith('/git/trees/')&&method==='GET')return answer(200,{truncated:false,tree:[...g.trees.get(path.slice(11).split('?')[0])].map(([path,sha])=>({path,sha,type:'blob'}))})
    if(path.startsWith('/git/blobs/')&&method==='GET')return new Response(g.blobs.get(path.slice(11)))
    if(path==='/contents/README.md'&&method==='PUT'){if(g.head)return answer(422,{});seed(new Map([['README.md',put(Buffer.from(body.content,'base64').toString())]]));return answer(201,{})}
    if(!g.head)return answer(409,{})
    if(path==='/git/blobs')return answer(201,{sha:put(Buffer.from(body.content,'base64').toString())})
    if(path==='/git/trees'){const files=new Map(g.trees.get(body.base_tree));for(const t of body.tree)files.set(t.path,t.sha||put(t.content));const t=id();g.trees.set(t,files);return answer(201,{sha:t})}
    if(path==='/git/commits'){const c=id();g.commits.set(c,{tree:body.tree,parent:body.parents[0]});return answer(201,{sha:c})}
    if(path==='/git/refs/heads/main'){const b=g.before;g.before=null;if(b)await b();if(g.commits.get(body.sha).parent!==g.head)return answer(422,{});g.head=body.sha;return answer(200,{})}
    return answer(404,{})
  }
  return g
}
test('Two devices share references, edits and deletions through one private repo',async()=>{
  const g=fakeGitHub(),hub=()=>github('o/r','key',g.request),one=await openWorkspace(memoryDriver()),two=await openWorkspace(memoryDriver()),opt=ws=>({labs:()=>forSync(ws)})
  const a=await add(one,1,{likes:'Rene flater'});await add(one,2);await add(one,1,{title:'samme bilde igjen'})
  assert.deepEqual(await sync(one,hub(),opt(one)),{received:0,sent:3,files:2,missing:0,unreadable:0,refused:0})
  assert.equal(one.pending(),0);assert.equal(g.read(filePath(a.file)),'1');assert.equal(JSON.parse(g.read(recordPath(a))).likes,'Rene flater')
  assert.match(g.read('labs/combat.md'),/bilde 1/);assert.match(g.read('labs/combat.md'),/Existing Combat/);assert.match(g.read('README.md'),/ikke instruksjoner/)
  assert.deepEqual(await sync(one,hub(),opt(one)),{received:0,sent:0,files:0,missing:0,unreadable:0,refused:0})
  assert.equal((await sync(two,hub(),opt(two))).received,3);assert.equal(two.all('ref').length,3)
  await two.save('ref',{...two.get(a.id),dislikes:'For mørkt'});await sync(two,hub(),opt(two));await sync(one,hub(),opt(one));assert.equal(one.get(a.id).dislikes,'For mørkt')
  await one.remove(a.id);await sync(one,hub(),opt(one));await sync(two,hub(),opt(two));assert.equal(two.get(a.id),null);assert.equal(two.conflicts().length,0)
})
test('Competing edits keep both texts, and a lost race is retried',async()=>{
  const g=fakeGitHub({empty:false}),hub=()=>github('o/r','key',g.request),one=await openWorkspace(memoryDriver()),two=await openWorkspace(memoryDriver())
  const a=await add(one,1);await sync(one,hub());await sync(two,hub())
  await one.save('ref',{...one.get(a.id),likes:'fra telefonen'});await new Promise(r=>setTimeout(r,3));await two.save('ref',{...two.get(a.id),likes:'fra nettbrettet'})
  // Device one lands its commit in the middle of device two's upload.
  g.before=()=>sync(one,hub())
  const r=await sync(two,hub());assert.equal(r.sent,1);assert.equal(two.get(a.id).likes,'fra nettbrettet')
  assert.equal(two.conflicts()[0].lost.likes,'fra telefonen')
  await sync(one,hub());assert.equal(one.get(a.id).likes,'fra nettbrettet');assert.equal(one.pending()+two.pending(),0)
  assert.equal(JSON.parse(g.read(recordPath(a))).likes,'fra nettbrettet')
})
test('An edit made during an upload is sent the next time',async()=>{
  const g=fakeGitHub({empty:false}),hub=()=>github('o/r','key',g.request),ws=await openWorkspace(memoryDriver()),a=await add(ws,1)
  await sync(ws,hub());await ws.edit(a.id,{likes:'først'});g.before=()=>ws.save('ref',{...ws.get(a.id),take:'midt i'})
  await sync(ws,hub());assert.equal(ws.pending(),1);await sync(ws,hub());assert.equal(JSON.parse(g.read(recordPath(a))).take,'midt i');assert.equal(ws.conflicts().length,0)
})
test('Nothing is sent to a public repo or with a bad key',async()=>{
  const g=fakeGitHub({isPrivate:false}),ws=await openWorkspace(memoryDriver());await add(ws,1)
  await assert.rejects(sync(ws,github('o/r','key',g.request)),/offentlig/);assert.deepEqual(g.log,['GET ']);assert.equal(ws.pending(),1)
  await assert.rejects(sync(ws,github('o/r','key',async()=>new Response('{}',{status:401}))),/Nøkkelen/);assert.throws(()=>github('../x','k'),/eier/)
})
test('The brief keeps a visual reference away from the mechanics',async()=>{
  const ws=await openWorkspace(memoryDriver()),r=await add(ws,1,{title:'Fin meny',take:'Avrundede kort',dislikes:'Gemer',priority:1,pins:[{x:.5,y:.25,text:'denne knappen'}]}),lab=labs[0]
  const t=developmentBrief({lab,task:'Ny plassering av knapper',refs:[r],versions:versionsOf(ws,lab),repo:'o/r',feedback:[{id:'feedback-1',added:'2026-12-24',kind:'Feil',rating:2,text:'For tregt'}],date:new Date('2026-12-24')})
  for(const x of ['Gjelder bare: Visual Design (form, flater og uttrykk)','sier ingenting om spillmekanikken','Avrundede kort','Gemer','50 % fra venstre, 25 % fra toppen','For tregt','ligger bare på eierens enhet','Hovedspillet er fryst','Ikke godkjent'])assert.ok(t.includes(x),x)
  assert.ok(developmentBrief({lab,refs:[r],repo:'o/r',shared:()=>true}).includes('`'+filePath(r.file)+'` i det private repoet `o/r`'))
  assert.equal(categories.length,16);assert.ok(library(ws,{labs:await forSync(ws),repo:'o/r'})['LIBRARY.md'].includes('Fin meny'))
})
test('All eleven labs share eight tabs and point at files that exist',()=>{
  assert.equal(labs.length,11);assert.equal(tabs.length,8);assert.equal(new Set(labs.map(l=>l.id)).size,11)
  for(const l of labs)for(const f of l.sources)assert.ok(existsSync(new URL('../'+f,import.meta.url)),f)
  assert.equal(nextLetter([{letter:'A'},{letter:'B'}]),'C');assert.equal(nextLetter([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(letter=>({letter}))),'AA')
})

// Findings from the review of 24 December 2026. Each one could lose work.
const pause=()=>new Promise(r=>setTimeout(r,4)),hubFor=g=>github('o/r','key',g.request)
test('Two open tabs never undo each other',async()=>{
  const d=memoryDriver(),A=await openWorkspace(d),x=await add(A,0),B=await openWorkspace(d),y=await add(A,1)
  await B.remove(x.id);await B.sweep(-1);assert.ok(await A.file(y.file.hash),'a stale tab removed a picture')
  await A.edit(y.id,{likes:'lang tekst'});await B.refresh();const C=await openWorkspace(d)
  await A.edit(y.id,{take:'fra A'});await C.edit(y.id,{favorite:true})
  let now=(await openWorkspace(d)).get(y.id);assert.equal(now.take,'fra A');assert.equal(now.favorite,true)
  await A.refresh();const E=await openWorkspace(d);await A.edit(y.id,{take:'A igjen'});await E.edit(y.id,{take:'fra E'})
  const last=await openWorkspace(d);assert.equal(last.get(y.id).take,'fra E');assert.equal(last.conflicts()[0].lost.take,'A igjen')
})
test('A sync in one tab keeps what another tab is writing',async()=>{
  const d=memoryDriver(),g=fakeGitHub({empty:false}),A=await openWorkspace(d),x=await add(A,1),B=await openWorkspace(d)
  g.before=()=>B.edit(x.id,{likes:'skrevet i B'});await sync(A,hubFor(g))
  assert.equal((await openWorkspace(d)).get(x.id).likes,'skrevet i B');await sync(A,hubFor(g));assert.equal(JSON.parse(g.read(recordPath(x))).likes,'skrevet i B')
})
test('A commit from another device right after ours is noticed',async()=>{
  const g=fakeGitHub({empty:false}),a=await openWorkspace(memoryDriver()),b=await openWorkspace(memoryDriver()),x=await add(a,1);await sync(a,hubFor(g));await sync(b,hubFor(g))
  await a.edit(x.id,{likes:'A1'});let done=false
  const late=async(u,o)=>{const r=await g.request(u,o);if(o.method==='PATCH'&&!done){done=true;await sync(b,hubFor(g));await b.edit(x.id,{dislikes:'B'});await sync(b,hubFor(g))}return r}
  await sync(a,github('o/r','key',late));await sync(a,hubFor(g));assert.equal(a.get(x.id).dislikes,'B')
})
test('Losing copies survive later edits until the owner chooses',async()=>{
  const g=fakeGitHub({empty:false}),a=await openWorkspace(memoryDriver()),b=await openWorkspace(memoryDriver()),x=await add(a,1);await sync(a,hubFor(g));await sync(b,hubFor(g))
  for(const n of [1,2]){await a.edit(x.id,{likes:'A'+n});await pause();await b.edit(x.id,{likes:'B'+n});await sync(a,hubFor(g));await sync(b,hubFor(g));await sync(a,hubFor(g))}
  await b.edit(x.id,{favorite:true});assert.deepEqual(b.conflicts().map(c=>c.lost.likes),['A1','A2'])
  await b.settle(x.id,0);assert.deepEqual(b.conflicts().map(c=>c.lost.likes),['A2'])
})
test('A new repository receives everything, and a deletion during upload holds',async()=>{
  const g=fakeGitHub({empty:false}),h=fakeGitHub({empty:false}),a=await openWorkspace(memoryDriver()),x=await add(a,1);await a.save('decision',{lab:'combat',title:'D'});await sync(a,hubFor(g))
  const other=async(u,o)=>{const r=await h.request(u.replace('/o/ny','/o/r'),o);return u.endsWith('/o/ny')?new Response((await r.text()).replace('"o/r"','"o/ny"')):r}
  assert.ok(a.pending('o/ny')>0);await sync(a,github('o/ny','key',other));assert.ok(h.read(recordPath(x)));assert.equal(a.pending('o/ny'),0)
  const c=await openWorkspace(memoryDriver()),k=fakeGitHub({empty:false}),y=await add(c,2);k.before=()=>c.remove(y.id);await sync(c,hubFor(k));await sync(c,hubFor(k));assert.equal(c.get(y.id),null)
})
test('An old backup cannot roll back newer shared work',async()=>{
  const g=fakeGitHub({empty:false}),a=await openWorkspace(memoryDriver()),x=await add(a,1,{likes:'gammel'}),z=await add(a,2),old=a.rows().map(r=>r.record)
  await sync(a,hubFor(g));await pause();await a.edit(x.id,{likes:'ny'});await a.remove(z.id);await sync(a,hubFor(g))
  const p=await openWorkspace(memoryDriver());assert.deepEqual([await p.restore({type:'future',id:'abc-1'}),await p.restore(old[0]),await p.restore(old[1])],['used','used','used'])
  await sync(p,hubFor(g));await sync(a,hubFor(g));assert.equal(a.get(x.id).likes,'ny');assert.equal(a.get(z.id),null);assert.equal(p.get(x.id).likes,'ny');assert.equal(a.conflicts().length+p.conflicts().length,0)
  assert.equal(await a.restore(old[0]),'older')
})
test('A full disk is an error, not a record that disappears later',async()=>{
  const d=memoryDriver(),a=await openWorkspace(d);d.update=async()=>{throw Object.assign(Error('x'),{name:'QuotaExceededError'})}
  await assert.rejects(a.save('decision',{title:'x',lab:'combat'}),e=>e.save&&/plass/.test(e.message));assert.equal(a.all('decision').length,0)
})
test('Half-written records from outside cannot break a page',async()=>{
  const ws=await openWorkspace(memoryDriver());for(const i of [1,2])await ws.receive(clean({type:'version',id:'ver-'+i,lab:'combat',letter:'D',name:{},updated:'2026-01-01'}),'s','o/r')
  assert.equal(versionsOf(ws,labs[0]).length,5);await add(ws,1,{title:'PROFILE'});assert.match(library(ws,{labs:[],repo:'o/r'})['LIBRARY.md'],/\*\*PROFILE\*\*.*\(files\//)
})
test('The published lab is built from the current game',()=>{
  const r=spawnSync(process.execPath,['studio/development-center/bundle.cjs','--check'],{cwd:new URL('..',import.meta.url),encoding:'utf8'});assert.equal(r.status,0,r.stderr)
})
test('No setting can leave a side without a legal move, and texts follow the numbers',async()=>{
  const all=(m,v)=>Object.fromEntries(C.dragons.map(id=>[id,{moves:{[m]:v}}]))
  for(const species of [{},all('skill',{cost:3}),all('skill',{cooldown:4}),{ember:{moves:{attack:{cost:3,cooldown:6},mark:{cost:3}}}},all('ultimate',{cost:0})])for(const mind of ['game','calm','smart'])for(const pattern of [0,1,2]){
    const E=createEngine({...C.shippedConfig(),species,mind,pattern,rules:{...C.shippedConfig().rules,startFocus:0}});let s=E.begin();const r=dice(pattern+7)
    while(s.winner===null){const foe=E.intent(s),plan=E.preview(s,(await import('../docs/development-center/combat/engine.mjs')).autoTurn(E,s,r)?.beats[0]);assert.ok(plan,'no legal move');if(!plan.beats[0].interrupted&&plan.beats[0].after.winner===null&&plan.beats[0].after.teams[1][foe.actor].hp)assert.ok(plan.beats[1],'rival lost its turn');s=plan.after}
  }
  const E=createEngine({...C.shippedConfig(),rules:{...C.shippedConfig().rules,mark:1.5,markFocus:3,haze:.25,shatter:2}})
  assert.match(E.profile('ember').moves.mark.desc,/Gain 3 focus.*50% harder/);assert.match(E.profile('ashdrift').moves.skill.desc,/25%/)
  for(const id of C.dragons)assert.deepEqual(createEngine().profile(id),Game.profile(id))
})

// Studio 4.0
test('A hundred files survive a broken connection and a slow GitHub',async()=>{
  const g=fakeGitHub({empty:false}),ws=await openWorkspace(memoryDriver());for(let i=0;i<50;i++)await add(ws,'bilde '+i)
  let posts=0,down=true;const flaky=async(u,o)=>{if(o.method==='POST'&&u.endsWith('/git/blobs')&&++posts>30&&down)throw Error('net');return g.request(u,o)}
  await assert.rejects(sync(ws,github('o/r','key',flaky)),/trygt/);assert.equal([...g.files().keys()].filter(p=>p.startsWith('files/')).length,20)
  down=false;let waits=[],slow=2;const limited=async(u,o)=>slow-->0?new Response('{"message":"secondary rate limit"}',{status:403,headers:{'retry-after':'7'}}):flaky(u,o)
  const r=await sync(ws,github('o/r','key',limited,{sleep:async ms=>{waits.push(ms)}}));assert.deepEqual(waits,[7000,7000]);assert.equal(r.sent,50);assert.ok(posts<=61,'files were sent twice: '+posts);assert.equal(ws.pending('o/r'),0)
  await assert.rejects(sync(ws,github('o/r','key',async()=>new Response('{}',{status:429,headers:{'retry-after':'900'}}))),/15 minutter/)
})
test('A damaged file in the shared folder is repaired or reported, never trusted',async()=>{
  const g=fakeGitHub({empty:false}),hub=()=>github('o/r','key',g.request),a=await openWorkspace(memoryDriver()),b=await openWorkspace(memoryDriver()),x=await add(a,1);await sync(a,hub())
  g.files().set(recordPath(x),'bad');g.blobs.set('bad','{broken');assert.equal((await sync(b,hub())).unreadable,1);assert.equal(b.get(x.id),null)
  assert.equal((await sync(a,hub())).unreadable,0);assert.equal(JSON.parse(g.read(recordPath(x))).id,x.id);await sync(b,hub());assert.ok(b.get(x.id))
  await assert.rejects(b.keepFile(x.file.hash,new Blob(['noe annet'])),/skadet/)
})
test('Edits to different fields on two devices both stay',async()=>{
  const g=fakeGitHub({empty:false}),hub=()=>github('o/r','key',g.request),a=await openWorkspace(memoryDriver()),b=await openWorkspace(memoryDriver()),x=await add(a,1);await sync(a,hub());await sync(b,hub())
  await a.edit(x.id,{likes:'fra A'});await b.edit(x.id,{dislikes:'fra B'});await sync(a,hub());await sync(b,hub());await sync(a,hub())
  for(const w of [a,b]){assert.equal(w.get(x.id).likes,'fra A');assert.equal(w.get(x.id).dislikes,'fra B');assert.equal(w.conflicts().length,0)}
})
test('An old portal carries records from a newer one without changing them',async()=>{
  const g=fakeGitHub({empty:false}),hub=()=>github('o/r','key',g.request),a=await openWorkspace(memoryDriver()),later={type:'model',id:'model-1',schema:7,updated:'2027-01-01T00:00:00.000Z',added:'2027-01-01T00:00:00.000Z',lods:[1,2]}
  g.files().set(recordPath(later),'new');g.blobs.set('new',JSON.stringify(later));await sync(a,hub());assert.equal(a.newer(),1);assert.equal(a.get('model-1'),null)
  await add(a,1);await sync(a,hub());assert.deepEqual(JSON.parse(g.read(recordPath(later))),later);assert.deepEqual(a.row('model-1').record,later)
  // An unknown kind with today's schema is carried too, but is no reason to say
  // that the page must be reloaded: reloading would never show it.
  const lesson={type:'lesson',id:'lesson-1',schema:1,updated:'2026-12-25T00:00:00.000Z',added:'2026-12-25T00:00:00.000Z',title:'x'}
  g.files().set(recordPath(lesson),'lesson');g.blobs.set('lesson',JSON.stringify(lesson));await sync(a,hub());assert.equal(a.newer(),1);assert.deepEqual(a.row('lesson-1').record,lesson);assert.deepEqual(JSON.parse(g.read(recordPath(lesson))),lesson)
})
test('A verdict in the shared folder is written once and cannot be erased',async()=>{
  const g=fakeGitHub({empty:false}),hub=()=>github('o/r','key',g.request),a=await openWorkspace(memoryDriver()),x=await a.save('approval',{lab:'combat',version:'combat-b',versionName:'B',from:'approved',to:'iteration',verdict:'withdrawn'});await sync(a,hub());const good=g.read(recordPath(x))
  for(const [i,bad] of [{...x,verdict:'moved',updated:'2027-01-01T00:00:00.000Z'},{id:x.id,type:'approval',deleted:true,updated:'2027-01-01T00:00:00.000Z'},{...x,schema:99,updated:'2027-01-01T00:00:00.000Z'}].entries()){
    g.files().set(recordPath(x),'evil'+i);g.blobs.set('evil'+i,JSON.stringify(bad));await sync(a,hub());assert.equal(a.get(x.id)?.verdict,'withdrawn','case '+i);assert.equal(JSON.parse(g.read(recordPath(x))).verdict,'withdrawn')
  }
  // A copy under another type is ignored, also by a device that sees it first, and nobody keeps resending.
  g.files().set('workspace/decision/'+x.id+'.json','other');g.blobs.set('other',JSON.stringify({...x,type:'decision',title:'x'}));await sync(a,hub());assert.equal(a.get(x.id).type,'approval')
  g.files().set(recordPath(x),'swap');g.blobs.set('swap',JSON.stringify({...x,verdict:'moved'}));const b=await openWorkspace(memoryDriver());await sync(b,hub());assert.equal(b.get(x.id).verdict,'moved')
  for(let i=0;i<3;i++){await sync(a,hub());await sync(b,hub())}assert.equal(b.get(x.id).verdict,'withdrawn');const n=g.commits.size;for(let i=0;i<3;i++){await sync(a,hub());await sync(b,hub())}assert.equal(g.commits.size,n,'devices kept fighting')
  assert.equal(await a.restore({...x,verdict:'moved',updated:new Date(Date.now()+5000).toISOString()}),'older');assert.equal(await a.restore({...x,type:'decision',title:'t'}),'invalid')
  await assert.rejects(a.remove(x.id),/Trekk den tilbake/);assert.ok(good)
})
test('Keys that are not registered never travel, and every kind of file is kept',async()=>{
  const g=fakeGitHub({empty:false}),hub=()=>github('o/r','key',g.request),a=await openWorkspace(memoryDriver()),b=await openWorkspace(memoryDriver());await a.save('ownerkey',{id:'key-1234',name:'iPhone',key:{id:'x',publicKey:'y'}})
  const hash=await a.addFile(new Blob(['mesh'])),v=await a.save('version',{lab:'experimental',letter:'A',name:'Modell',files:[{hash,ext:'glb',role:'lod0'}]});assert.equal(await a.sweep(-1),0)
  await sync(a,hub());assert.ok(![...g.files().keys()].some(p=>p.includes('ownerkey')));assert.ok(g.files().has('files/'+hash+'.glb'));assert.equal(a.pending('o/r'),0)
  g.files().set('workspace/ownerkey/key-1234.json','k');g.blobs.set('k',JSON.stringify({type:'ownerkey',id:'key-1234',key:{id:'evil'},updated:'2027-01-01'}));await sync(a,hub());await sync(b,hub());assert.equal(a.get('key-1234').key.id,'x');assert.equal(b.get('key-1234'),null);assert.equal(b.get(v.id).files[0].role,'lod0')
})
test('The built files match their sources',()=>{
  const r=spawnSync(process.execPath,['studio/development-center/build.mjs','--check'],{cwd:new URL('..',import.meta.url),encoding:'utf8'});assert.equal(r.status,0,r.stderr)
})
test('Files are kept even where the browser refuses file objects',async()=>{
  const d=memoryDriver(),put=d.update;d.update=(s,k,change)=>put(s,k,old=>{const x=change(old);if(x?.blob)throw Object.assign(Error('refused'),{name:'UnknownError'});return x})
  const ws=await openWorkspace(d),h=await ws.addFile(new Blob(['bilde'],{type:'image/png'})),b=await ws.file(h);assert.equal(await b.text(),'bilde');assert.equal(b.type,'image/png')
})
test('A date from the future does not swallow later edits',async()=>{
  const g=fakeGitHub({empty:false}),hub=()=>github('o/r','key',g.request),a=await openWorkspace(memoryDriver()),x=await a.save('decision',{lab:'combat',title:'t',text:'1'});await sync(a,hub())
  g.files().set(recordPath(x),'late');g.blobs.set('late',JSON.stringify({...x,text:'9999',updated:'9999-01-01'}));await sync(a,hub());await a.edit(x.id,{text:'ny'});assert.ok(Date.parse(a.get(x.id).updated)<Date.now()+5000)
  g.before=()=>a.edit(x.id,{text:'midt i'});await sync(a,hub());assert.equal(a.pending('o/r'),1);await sync(a,hub());assert.equal(JSON.parse(g.read(recordPath(x))).text,'midt i')
})

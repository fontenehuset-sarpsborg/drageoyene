import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {verdict,journey,contentHash,canonical} from '../docs/development-center/approval.mjs'
import {summary,fromGitHub,fromWorkspace} from '../docs/development-center/log.mjs'
import {clean,filePath,filesOf,openWorkspace,memoryDriver,recordPath} from '../docs/development-center/workspace.mjs'
import {github,sync} from '../docs/development-center/sync.mjs'
import {hub} from './portal-stage.cjs'
import {journeyOf} from '../docs/development-center/labs/versions.mjs'
import {assetLab,mainFile,refresh} from '../docs/development-center/pipeline/model.mjs'
import {checkedView,turnaroundList,validTurnaround} from '../docs/development-center/pipeline/turnaround.mjs'

const v={id:'combat-b',lab:'combat',letter:'B',name:'B',note:'x',scope:'both',mechanic:{a:1},design:{b:2},stage:'prototype'}
const now=await contentHash(v),yes=(to,id,more={})=>({type:'approval',id,lab:'combat',version:v.id,to,verdict:to,content:now,clears:[],...more}),stop=(id,verdict='withdrawn',more={})=>({type:'approval',id,lab:'combat',version:v.id,to:verdict==='rejected'?'rejected':'iteration',verdict,...more})
const status=async(...r)=>(await verdict(v,r)).status

test('One tap approves exactly the version the owner saw',async()=>{
  const a=yes('approved','approval-1'),r=yes('ready','approval-2'),z=yes('integrated','approval-3')
  assert.equal(await status(),'none');assert.equal(await status(a),'approved');assert.equal(await status(r,a),'ready');assert.equal(await status(z,a,r),'integrated')
  assert.equal(await status(r),'none','a step was jumped');assert.equal(await status(a,z),'approved')
  const changed=await verdict({...v,mechanic:{a:2}},[a,r]);assert.deepEqual([changed.status,changed.problem],['none','changed'])
  assert.equal((await verdict({...v,files:[{hash:'f'.repeat(64),ext:'glb'}]},[a])).status,'none')
  assert.equal(await status({...a,lab:'ui'}),'none');assert.equal(await status({...a,content:undefined}),'none','a claim about nothing in particular counted')
  const e={...v,engine:'old'},ea={...a,content:await contentHash(e)};assert.equal((await verdict(e,[ea],'new')).problem,'engine');assert.equal((await verdict(e,[ea],'old')).problem,null)
  assert.equal(canonical({b:1,a:{d:1,c:undefined}}),canonical({a:{d:1},b:1}))
})
test('A no stands until a later yes names it, whatever the clocks say',async()=>{
  const a=yes('approved','approval-1'),s=stop('approval-2');assert.equal(await status(a,s),'none');assert.deepEqual((await verdict(v,[a,s])).stops,['approval-2'])
  const again=yes('approved','approval-3',{clears:['approval-2']});assert.equal(await status(a,s,again),'approved');assert.equal(await status(a,s,again,stop('approval-4')),'none')
  const no=stop('approval-5','rejected'),open=stop('approval-6','reopened',{clears:['approval-5']});assert.equal(await status(no),'rejected');assert.equal(await status(no,open),'none');assert.equal(await status(a,no,open),'none','reopening revived an old approval')
})
test('Decisions signed before the change still count',async()=>{
  const old={type:'approval',id:'approval-1',lab:'combat',version:v.id,to:'approved',verdict:'signed',statement:{action:'approve',content:now,clears:['approval-0']},proof:{}}
  assert.equal(await status(stop('approval-0'),old),'approved')
})
test('Tests and reviews never decide for the owner',async()=>{
  const e=(kind,more={})=>({version:v.id,kind,by:'Claude',at:'2026-12-25',result:'pass',content:now,...more})
  const j=await journey({...v,stage:'integrated'},{evidence:[e('auto'),e('technical'),e('approved')]}),done=j.steps.filter(s=>s.state==='done').map(s=>s.id)
  assert.deepEqual(done,['idea','prototype','auto','technical','manual']);assert.equal(j.steps[2].who,'Claude')
  const old=await journey(v,{evidence:[e('auto',{content:'0'.repeat(64)}),e('technical',{result:'fail'})]});assert.deepEqual(old.steps.slice(2,4).map(s=>s.state),['todo','fail'])
  for(const x of JSON.parse(readFileSync(new URL('../studio/development-center/evidence.json',import.meta.url),'utf8')).evidence)assert.ok(['auto','technical'].includes(x.kind)&&x.by&&!/eier/i.test(x.by))
})
test('The log reads what GitHub remembers, and leaves out what was dropped',()=>{
  const p=(number,more)=>({number,title:'T'+number,body:'# Tittel\n\nKort **om** [dette](http://x).\n\n- a',state:'closed',created_at:'2026-12-25T08:00:00Z',merged_at:null,head:{ref:'claude/x'},...more})
  const l=fromGitHub([p(1,{merged_at:'2026-12-25T09:00:00Z'}),p(2),p(3,{state:'open',head:{ref:'x'},body:null})]);assert.deepEqual(l.map(x=>[x.title,x.open,x.by]),[['T1',false,'Claude'],['T3',true,'']]);assert.equal(l[0].text,'Kort om dette.');assert.equal(l[0].at,'2026-12-25T09:00:00Z')
  assert.equal(summary(null),'');assert.equal(summary('<!-- a -->\n\n| a |'),'')
})
test('The log tells what happened to a model',async()=>{
  const ws=await openWorkspace(memoryDriver());await ws.save('asset',{id:'asset-one',title:'Titan',category:'architecture'});await ws.save('version',{id:'version-one',lab:'assets',asset:'asset-one',letter:'A',name:'Titan',by:'Eieren',files:[]})
  await ws.save('approval',{lab:'assets',version:'version-one',versionName:'A · Titan',to:'rejected',verdict:'rejected',comment:'Tynnere bein'});await ws.save('approval',{lab:'game',version:'pr-7',versionName:'Endring 7',to:'release',verdict:'signed'});await ws.save('version',{id:'combat-b',lab:'combat',stage:'testing'})
  const l=fromWorkspace(ws),t=l.map(x=>x.title);assert.ok(t.includes('Titan · Versjon A lagt til'));assert.ok(t.includes('Titan · Versjon A: Endringer ønsket'));assert.ok(t.includes('Endring 7 signert'));assert.equal(l.length,3);assert.equal(l.find(x=>x.text==='Tynnere bein').link,'#modell/asset-one?v=version-one')
})

// One owner decision per set of four model references. Use synthetic files only.
async function fixture(ws,age='baby',letter='A'){
  const files=[],date='2026-01-01T12:00:00.000Z'
  for(const view of ['front','left','back','right']){
    const blob=new Blob([age+view]),hash=await ws.addFile(blob)
    files.push({role:'view',view,hash,bytes:blob.size,ext:'png',name:view+'.png'})
  }
  return clean({type:'version',id:'version-classic-'+age+'-turn-'+letter.toLowerCase(),lab:'assets',kind:'turnaround',arch:'classic',age,
    name:'Classic · '+(age==='baby'?'Baby':'Juvenile'),letter,stage:'testing',by:'ChatGPT',added:date,updated:date,files})
}

test('two private view sets survive clean and use the normal file store without model assets',async()=>{
  const ws=await openWorkspace(memoryDriver())
  assert.equal(turnaroundList(ws),null)
  for(const age of ['baby','young']){
    const v=await fixture(ws,age)
    assert.equal(recordPath(v),'workspace/version/version-classic-'+age+'-turn-a.json')
    await ws.save('version',v)
    const stored=ws.get(v.id)
    assert.equal(validTurnaround(stored),true)
    assert.equal(mainFile(stored),undefined)
    assert.deepEqual(filesOf(stored),v.files)
    for(const f of v.files){
      assert.equal(filePath(f),'files/'+f.hash+'.png')
      const b=await checkedView(ws,f)
      assert.equal(b.type,'image/png')
      assert.equal(await b.text(),age+f.view)
    }
  }
  assert.equal(ws.all('asset').length,0)
  assert.equal(ws.all('approval').length,0)
})

test('no approval on the wrong age, version, type, file order, or duplicate views',async()=>{
  const v=await fixture(await openWorkspace(memoryDriver())),[a,b,c,d]=v.files
  for(const patch of [{age:'young'},{age:'juvenile'},{kind:'model'},{lab:'other'},{arch:'wyvern'},{letter:'B'},{name:'Classic · Juvenile'},{asset:'other'},
    {files:[a,b,c]},{files:[b,a,c,d]},{files:[a,b,c,d,a]},...[{hash:a.hash},{hash:'broken'},{role:'model'},{view:'left'},{bytes:0},{ext:'svg'}].map(change=>({files:[a,b,c,{...d,...change}]}))])
    assert.equal(validTurnaround({...v,...patch}),false,JSON.stringify(patch))
})

test('cached bytes are checked against both size and hash before display',async()=>{
  const ws=await openWorkspace(memoryDriver()),v=await fixture(ws),[f]=v.files
  await assert.rejects(checkedView(ws,{...f,bytes:f.bytes+1}),/stemmer ikke/)
  await assert.rejects(checkedView({file:async()=>new Blob(['x'.repeat(f.bytes)])},f),/stemmer ikke/)
})

test('the ordinary owner ledger covers one exact set and supports withdrawal',async()=>{
  const ws=await openWorkspace(memoryDriver()),a=await fixture(ws),b=await fixture(ws,'baby','B'),y=await fixture(ws,'young')
  for(const v of [a,b,y])await ws.save('version',v)
  const decision={lab:'assets',version:a.id,from:'testing',to:'approved',verdict:'approved',content:await contentHash(a)}
  await ws.save('approval',decision)
  await refresh(ws)
  const status=v=>journeyOf(ws,v.id,assetLab).status
  assert.deepEqual([a,b,y].map(status),['approved','none','none'])
  for(const patch of [{age:'young'},{files:a.files.toReversed()},{files:[y.files[0],...a.files.slice(1)]}]){
    const result=await verdict({...a,...patch},ws.all('approval'))
    assert.equal(result.status,'none')
    assert.equal(result.problem,'changed')
  }
  await ws.save('approval',{lab:'assets',version:a.id,from:'approved',to:'iteration',verdict:'withdrawn'})
  await refresh(ws)
  assert.equal(status(a),'none')
})

test('sync moves all four files and round-trips an owner response between devices',async()=>{
  const remote=hub(),api=github('test/refs','fake',async(url,{method,body})=>{
    let response
    await remote.serve({request:()=>({url:()=>url,method:()=>method,postData:()=>body}),
      fulfill:r=>{response=new Response(r.body,{status:r.status})}})
    return response
  })
  const studio=await openWorkspace(memoryDriver()),phone=await openWorkspace(memoryDriver())
  const v=await studio.save('version',await fixture(studio,'young'))
  assert.equal((await sync(studio,api)).files,4)
  await sync(phone,api)
  const copy=phone.get(v.id)
  assert.ok(validTurnaround(copy))
  for(const f of copy.files){
    assert.equal(await phone.hasFile(f.hash),false)
    await phone.keepFile(f.hash,await api.call('/contents/'+filePath(f),'GET',null,true))
    assert.equal(await (await checkedView(phone,f)).text(),'young'+f.view)
  }
  await phone.save('approval',{lab:'assets',version:copy.id,to:'approved',verdict:'approved',content:await contentHash(copy)})
  await sync(phone,api);await sync(studio,api);await refresh(studio)
  assert.equal(journeyOf(studio,v.id,assetLab).status,'approved')
})

test('the same version letter can point to two different age reviews in the log',async()=>{
  const ws=await openWorkspace(memoryDriver())
  for(const age of ['baby','young']){
    const r=await ws.save('version',await fixture(ws,age))
    await ws.save('approval',{lab:'assets',version:r.id,to:'approved',verdict:'approved',content:await contentHash(r)})
    const entries=fromWorkspace(ws).filter(a=>a.link==='#pipeline?views='+r.id)
    assert.equal(entries.length,2)
    assert(entries.every(a=>a.title.startsWith(r.name+' · ')))
    assert(entries.some(a=>a.title.includes('Godkjent')))
  }
})

test('all planned ages and only those ages pass the private workspace boundary',async()=>{
  const {plans}=await import('../docs/development-center/production/family-plans.mjs')
  const seed=await fixture(await openWorkspace(memoryDriver()))
  let total=0
  for(const {id:arch,stages} of plans)for(const age of ['baby','young','adult']){
    const cap=s=>s[0].toUpperCase()+s.slice(1)
    const v={...seed,arch,age,id:'version-'+arch+'-'+age+'-turn-a',name:cap(arch)+' · '+(arch==='classic'&&age==='young'?'Juvenile':cap(age))}
    assert.equal(validTurnaround(clean(v)),stages.includes(age),v.id)
    if(!stages.includes(age))continue
    total++
    for(const files of [[...v.files,null],v.files.slice(1),v.files.toReversed(),v.files.map((x,i)=>i?x:{...x,bytes:String(x.bytes)}),v.files.map((x,i)=>i?x:{...x,ext:['png']})])
      assert.ok(!validTurnaround(clean({...v,files})))
  }
  assert.equal(total,28)
})
test('a replaced private set never reuses approval or writes old files back',async()=>{
  const ws=await openWorkspace(memoryDriver()),a=await fixture(ws),b=await fixture(ws,'young')
  await ws.receive(a,'sha-a','test/refs')
  const decision={lab:'assets',version:a.id,to:'approved',verdict:'approved',content:await contentHash(a)}
  await ws.save('approval',decision)
  await ws.receive({...a,files:a.files.map(f=>Object.fromEntries(Object.entries(f).reverse()))},'reordered','test/refs')
  assert.equal(ws.row(a.id).dirty,false)
  assert.equal(ws.row(a.id).lost,undefined)
  const {inventory}=await import('../docs/development-center/inbox.mjs')
  const notification=async()=>(await inventory(ws,{current:[],all:[]})).find(item=>item.record===a.id)
  assert.equal((await notification()).waiting,false)
  await ws.receive({...a,files:b.files},'sha-b','test/refs')
  const changed=await notification()
  assert.equal(changed.unread,true)
  assert.equal(changed.waiting,true)
  await ws.save('seen',{id:changed.id,state:'read'})
  assert.equal((await notification()).waiting,true)
  assert.equal((await verdict(ws.get(a.id),ws.all('approval'))).problem,'changed')
  assert.equal(ws.row(a.id).dirty,false)
  assert.equal(ws.all('approval').length,1)
})

test('The mobile inbox tracks one revision and never decides for the owner',async()=>{
  const {inventory,filtered,modelID,modelLink}=await import('../docs/development-center/inbox.mjs')
  const ws=await openWorkspace(memoryDriver())
  const original=await inventory(ws,{current:[],all:[]})
  assert.equal(original.some(r=>r.unread||r.waiting||r.m?.kind==='history'),false)
  const trials=original.filter(r=>r.arch==='serpent')
  assert.deepEqual(trials.map(r=>[r.age,r.m.kind,r.m.revision]),[['adult','trial',2]])
  assert.ok(trials[0].href.includes('rev='+trials[0].m.file.sha256+'&v=2'))
  const m=original.find(x=>x.arch==='classic'&&x.age==='adult').m
  const v={...m,version:m.version+1,clips:[{name:'idle'}]}
  const changed={current:[v],all:[v]}
  const next=async()=>filtered(new URLSearchParams('nye&arch=classic&age=adult'),await inventory(ws,changed))
  const fresh=await next()
  assert.equal(fresh.length,1)
  assert.equal(fresh[0].uid,modelID(v))
  const {digest}=await import('../docs/development-center/workspace.mjs')
  assert.equal(fresh[0].id,'seen-'+(await digest(new Blob([modelID(v)]))).slice(0,56))
  assert.notEqual(fresh[0].uid,modelID(m))
  assert.ok(modelLink(v).includes('rev='+m.file.sha256+'&v='+v.version))
  assert.equal(fresh[0].waiting,false)
  await ws.save('seen',{id:fresh[0].id,state:'read'})
  assert.equal((await next()).length,0)
  await ws.save('seen',{id:fresh[0].id,state:'unread'})
  assert.equal((await next()).length,1)
  assert.equal(ws.all('approval').length,0)
  assert.equal(ws.all('version').length,0)
})

test('Historical Serpent links keep their own files outside the active feed', async()=>{
  const {archived}=await import('../docs/development-center/pipeline/history.mjs')
  const files=new Set()
  for(const stage of ['baby','young','adult']){
    const sj=archived('serpent',stage,'1'),coil=archived('serpent',stage,'coilback')
    assert.equal(sj,archived('serpent',stage,'sjokrone'))
    for(const m of [sj,coil]){
      assert.equal(m.kind,'history')
      assert.equal(m.stage,stage)
      files.add(m.file.sha256)
    }
    assert.equal(archived('classic',stage,'coilback'),undefined)
  }
  assert.equal(files.size,6)
})

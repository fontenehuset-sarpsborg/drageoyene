import test from 'node:test'
import assert from 'node:assert/strict'
import {openWorkspace,memoryDriver,recordPath} from '../docs/development-center/workspace.mjs'
import {sync,gitSha} from '../docs/development-center/sync.mjs'

const queuePath='design/QUEUE.json'
const idea=(ws,text,state='queued')=>ws.save('thought',{context:'bygg/mill',title:'Mill',state,text})
const read=(files,path)=>JSON.parse(files.get(path).content)
const queue=files=>files.has(queuePath)?read(files,queuePath):{pending:[],confirmed:[]}
function verify(files){
  const {pending,confirmed}=queue(files)
  for(const {path,updated} of pending){
    assert.ok(files.has(path),'Dangling pointer: '+path)
    const row=read(files,path)
    assert.equal(row.state,'queued')
    assert.equal(row.updated,updated)
    assert.equal(recordPath(row),path)
  }
  for(const path of confirmed)assert.equal(read(files,path).state,'confirmed')
  const entries=[...files.keys()].filter(p=>p.startsWith('workspace/thought/'))
  const answers=[...files.keys()].filter(p=>p.startsWith('workspace/reply/')).map(p=>read(files,p))
  const unanswered=r=>r.state==='queued'&&!answers.some(a=>!a.deleted&&a.thought===r.id&&a.sourceUpdated===r.updated&&['review','question'].includes(a.state))
  assert.deepEqual(pending.map(x=>x.path).sort(),entries.filter(p=>unanswered(read(files,p))).sort())
  assert.deepEqual(confirmed.sort(),entries.filter(p=>read(files,p).state==='confirmed').sort())
}

// Simulates atomic Git ref updates and concurrent, non-fast-forward writers.
function fixture(){
  const trees=new Map([['start',new Map()]]),commits=new Map()
  let head='start',counter=0
  const repo={
    files:()=>trees.get(head),
    inspect:async()=>({full_name:'test/refs',default_branch:'main',private:true}),
    head:async()=>({commit:head,tree:head,files:new Map([...repo.files()].map(([p,f])=>[p,f.sha]))}),
    blob:async sha=>new Blob([[...repo.files().values()].find(f=>f.sha===sha).content]),
    async call(path,method,body){
      if(path==='/git/trees'){
        const tree=new Map(trees.get(body.base_tree))
        for(const {path,content,sha} of body.tree){
          if(sha===null)tree.delete(path)
          else tree.set(path,{content,sha:await gitSha(content)})
        }
        const sha='tree-'+ ++counter
        trees.set(sha,tree)
        return {sha}
      }
      if(path==='/git/commits'){commits.set(body.tree,body.parents[0]);return {sha:body.tree}}
      assert.equal(method,'PATCH')
      if(commits.get(body.sha)!==head)throw Object.assign(Error('changed head'),{status:409})
      head=body.sha
      verify(repo.files())
      await repo.afterCommit?.()
    }
  }
  return repo
}

test('a mid-sync save is not shared until the next run, even after a restart',async()=>{
  const hub=fixture(),driver=memoryDriver(),ws=await openWorkspace(driver)
  const local=await idea(ws,'scratch','note')
  let late,report
  await sync(ws,hub,{labs:async()=>{late=await idea(ws,'queued during sync');return []},onHead:h=>report=h})
  assert.deepEqual(queue(hub.files()).pending,[])
  assert.equal(hub.files().has(recordPath(late)),false)
  assert.equal(ws.row(late.id).dirty,true)
  assert.deepEqual(report.thoughts.map(r=>r.id),[local.id])
  const reloaded=await openWorkspace(driver)
  await sync(reloaded,hub,{onHead:h=>report=h})
  assert.deepEqual(queue(hub.files()).pending,[{path:recordPath(late),updated:late.updated}])
  const shared=report.thoughts.find(r=>r.id===late.id)
  assert.deepEqual(shared,{id:late.id,state:'queued',updated:late.updated,sha:reloaded.row(late.id).sha})
  const prior=report
  await sync(reloaded,hub,{onHead:h=>report=h})
  assert.deepEqual(report,prior)
})

test('editing while uploading keeps the prior committed revision visible until withdrawal is shared',async()=>{
  const hub=fixture(),ws=await openWorkspace(memoryDriver())
  const first=await idea(ws,'review this')
  let report
  await sync(ws,hub,{extra:async()=>{await ws.edit(first.id,{state:'note',text:'private revision'});return {}},onHead:h=>report=h})
  assert.equal(report.thoughts[0].updated,first.updated)
  assert.equal(report.thoughts[0].state,'queued')
  assert.equal(ws.row(first.id).dirty,true)
  assert.equal(read(hub.files(),recordPath(first)).text,first.text)
  await sync(ws,hub)
  assert.equal(queue(hub.files()).pending.length,0)
  await ws.edit(first.id,{state:'queued'})
  await sync(ws,hub)
  await ws.remove(first.id)
  await sync(ws,hub)
  assert.deepEqual(queue(hub.files()).pending,[])
})

test('each partial batch is internally consistent even after loss of the ref acknowledgement',async()=>{
  const hub=fixture(),store=memoryDriver(),ws=await openWorkspace(store)
  const first=await idea(ws,'one'),second=await idea(ws,'two')
  await sync(ws,hub)
  // Force two batches with synthetic, long histories, without real attachments.
  const history=Array.from({length:1050},()=>({text:'x'.repeat(4000)}))
  await ws.edit(first.id,{text:'new version',history})
  await ws.edit(second.id,{state:'note'})
  hub.afterCommit=()=>{throw Error('connection lost')}
  await assert.rejects(sync(ws,hub),/connection lost/)
  assert.equal(queue(hub.files()).pending.length,2)
  assert.equal(read(hub.files(),recordPath(second)).state,'queued')
  hub.afterCommit=null
  const resumed=await openWorkspace(store)
  await sync(resumed,hub)
  assert.equal(queue(hub.files()).pending.length,1)
  assert.equal(read(hub.files(),recordPath(second)).state,'note')
  assert.equal(resumed.pending('test/refs'),0)
})

test('two devices racing at commit rebuild the queue on the new head and keep review separate',async()=>{
  const hub=fixture(),a=await openWorkspace(memoryDriver()),b=await openWorkspace(memoryDriver())
  const one=await idea(a,'one'),two=await idea(b,'two')
  let raced=false
  await sync(a,hub,{extra:async()=>{if(!raced){raced=true;await sync(b,hub)}return {}}})
  assert.equal(queue(hub.files()).pending.length,2)
  await sync(b,hub)
  assert.equal(b.get(one.id).text,'one')
  await b.edit(one.id,{state:'question',take:'How long?'})
  await sync(b,hub);await sync(a,hub)
  assert.equal(a.get(one.id).state,'question')
  await a.edit(one.id,{state:'queued',text:'30 minutes',take:''})
  await sync(a,hub);await sync(b,hub)
  await b.edit(one.id,{state:'review',take:'Thirty minutes.'})
  await sync(b,hub);await sync(a,hub)
  await a.edit(one.id,{state:'confirmed'})
  await sync(a,hub);await sync(b,hub)
  assert.deepEqual(queue(hub.files()).confirmed,[recordPath(one)])
  assert.deepEqual(queue(hub.files()).pending,[{path:recordPath(two),updated:two.updated}])
  assert.equal(b.get(one.id).state,'confirmed')
  assert.equal(b.all('approval').length,0)
})

test('one unreadable shared comment is left alone and stops nothing else',async()=>{
  const hub=fixture(),ws=await openWorkspace(memoryDriver())
  const kept=await idea(ws,'readable idea'),lost=await idea(ws,'will be damaged')
  await sync(ws,hub)
  const path=recordPath(lost),whole=read(hub.files(),path)
  for(const content of ['{broken',JSON.stringify({...whole,text:''})]){
    hub.files().set(path,{content,sha:await gitSha(content)})
    await ws.edit(lost.id,{state:'note'}).catch(()=>{})
    const yes=await ws.save('approval',{lab:'assets',version:'version-x',to:'approved',verdict:'approved'})
    // The stage's own rule reads every comment, so look at the files instead.
    const result=await sync(ws,{...hub,call:async(route,method,body)=>{
      if(!route.startsWith('/git/refs/'))return hub.call(route,method,body)
      try{return await hub.call(route,method,body)}catch(e){if(e.status)throw e}
    }})
    assert.equal(result.held,1)
    assert.equal(result.unreadable,1)
    assert.ok(hub.files().has(recordPath(yes)),'an answer is shared all the same')
    assert.equal(hub.files().get(path).content,content,'the damaged original is untouched')
    assert.deepEqual(queue(hub.files()).pending.map(x=>x.path),[recordPath(kept)])
    assert.equal(ws.get(lost.id).text,'will be damaged')
  }
})

test('reconnect repairs a stale index and does not expose unmarked drafts or uncommitted changes',async()=>{
  const hub=fixture(),ws=await openWorkspace(memoryDriver())
  const prior=await idea(ws,'original')
  await sync(ws,hub)
  const path=recordPath(prior)
  // An agent edited a record directly, before Studio has refreshed its index.
  const content=JSON.stringify({...prior,state:'review',take:'Example',updated:new Date(Date.parse(prior.updated)+50).toISOString()})
  hub.files().set(path,{content,sha:await gitSha(content)})
  let report
  await sync(ws,hub,{onHead:h=>report=h})
  assert.equal(report.thoughts[0].state,'review')
  assert.equal(report.thoughts[0].sha,await gitSha(content))
  assert.deepEqual(queue(hub.files()).pending,[])
  const old=ws.get(prior.id)
  await ws.edit(prior.id,{state:'note',text:'changed',take:''})
  await assert.rejects(ws.save('thought',{...old,state:'confirmed'}),/Endret/)
  await sync(ws,hub)
  assert.deepEqual(queue(hub.files()).confirmed,[])
  assert.equal(JSON.stringify(queue(hub.files())).includes('changed'),false)
})

test('a dropped download never rolls back another device’s newer comment',async()=>{
  const hub=fixture(),a=await openWorkspace(memoryDriver()),b=await openWorkspace(memoryDriver())
  const r=await idea(a,'first')
  await sync(a,hub);await sync(b,hub)
  await b.edit(r.id,{text:'newer'})
  await sync(b,hub)
  const before=hub.files(),blob=hub.blob
  hub.blob=async()=>({text:async()=>{throw TypeError('Failed to fetch')}})
  await assert.rejects(sync(a,hub),/Failed to fetch/)
  assert.equal(hub.files(),before)
  hub.blob=blob
  await sync(a,hub)
  assert.equal(a.get(r.id).text,'newer')
  verify(hub.files())
})

test('keep the exact timestamp spelling used by an external writer',async()=>{
  const hub=fixture(),a=await openWorkspace(memoryDriver()),b=await openWorkspace(memoryDriver())
  const r=await idea(a,'test')
  await sync(a,hub)
  const updated='2026-01-02T12:00:00Z',content=JSON.stringify({...r,updated})
  hub.files().set(recordPath(r),{content,sha:await gitSha(content)})
  await sync(b,hub)
  await sync(b,hub)
  assert.equal(queue(hub.files()).pending[0].updated,updated)
  verify(hub.files())
})

// Header observation must not migrate a legacy credential in the disappearing
// document during reload; only the new document's connection startup may do so.
test('header visibility update is read-only with respect to legacy storage',async()=>{
  const {mountHeaderSync}=await import('../docs/development-center/studio.mjs')
  const storage=new Map(),handlers=new Map(),key='dragon-isles-reference-shelf'
  const saved=Object.fromEntries(['sessionStorage','localStorage','document','addEventListener','removeEventListener'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]))
  const mock={getItem:k=>storage.get(k)??null,removeItem:k=>storage.delete(k)}
  let stop
  try{
    Object.assign(globalThis,{sessionStorage:mock,localStorage:mock,
      document:{addEventListener:(k,f)=>handlers.set(k,f),removeEventListener:k=>handlers.delete(k)},
      addEventListener:()=>{},removeEventListener:()=>{}})
    const label={textContent:''},box={dataset:{},querySelector:()=>label,setAttribute:()=>{}}
    stop=mountHeaderSync({pending:()=>0,watch:()=>()=>{}},box)
    // The legacy entry is inserted immediately before reload, as in the Office test.
    const fixture=JSON.stringify({repo:'test/refs',key:'fixture'})
    storage.set(key,fixture)
    handlers.get('visibilitychange')()
    assert.equal(storage.get(key),fixture)
    assert.equal(box.dataset.sync,'not-synced')
  }finally{
    stop?.()
    for(const [k,d] of Object.entries(saved))if(d)Object.defineProperty(globalThis,k,d);else delete globalThis[k]
  }
})

test('gameplay topic metadata syncs separately from the AI review queue',async()=>{
  const hub=fixture(),a=await openWorkspace(memoryDriver()),b=await openWorkspace(memoryDriver())
  const profile=await a.save('gameplaytopic',{id:'gameplaytopic-trading',context:'gameplay/trading',name:'Trading',icon:'assets',text:'Planlegg bytte',prompts:['Hva skal kunne byttes?']})
  const draft=await a.save('thought',{context:'gameplay/trading',title:'Trading',text:'Kanskje bytte egg?',state:'note'})
  await sync(a,hub);await sync(b,hub)
  assert.deepEqual(b.get(profile.id),profile)
  assert.equal(b.get(draft.id).state,'note')
  assert.deepEqual(queue(hub.files()).pending,[])
  await b.edit(profile.id,{icon:'adventure',prompts:['Hvordan skjer et bytte?']})
  await b.edit(draft.id,{state:'queued'})
  await sync(b,hub);await sync(a,hub)
  assert.equal(a.get(profile.id).icon,'adventure')
  assert.deepEqual(queue(hub.files()).pending.map(x=>x.path),[recordPath(draft)])
  assert.equal(a.all('approval').length,0)
  await assert.rejects(a.save('gameplaytopic',{id:'gameplaytopic-wrong',context:'gameplay/trading',name:'Wrong'}),/Ugyldig/)
})

test('Gameplay always has eight starters and groups legacy and new paths without duplicate cards',async()=>{
  const {gameplayCatalog,canonicalTopic}=await import('../docs/development-center/thoughts.mjs')
  assert.equal(gameplayCatalog([],[]).length,8)
  const old={context:'gameplay/mechanics/resources',topics:['gameplay/resources']}
  const catalog=gameplayCatalog([{context:'gameplay/combat',name:'Combat',text:'Custom',icon:'combat',prompts:['What?']}],[old,{context:'gameplay/trading/auctions'}])
  assert.equal(canonicalTopic(old.context),'gameplay/resources')
  assert.equal(catalog.filter(x=>x.path==='gameplay/resources').length,1)
  assert.ok(!catalog.some(x=>x.path==='gameplay/mechanics'))
  assert.equal(catalog.find(x=>x.path==='gameplay/combat').text,'Custom')
  assert.ok(catalog.find(x=>x.path==='gameplay/trading/auctions'))
})

test('Sharing says «Delt» only when it was checked a moment ago and nothing waits',async()=>{
  const {shareState}=await import('../docs/development-center/studio.mjs')
  const now=Date.UTC(2026,11,30,12),ok={connected:true,state:'done',at:now-60000,waiting:0,now},key=x=>shareState({...ok,...x}).key
  assert.equal(key({}),'shared');assert.equal(shareState(ok).small,'Sjekket 1 min siden')
  const cases={waiting:{waiting:2},failed:{state:'failed',code:401},offline:{online:false},busy:{busy:true},unknown:{at:0},partial:{state:'partial'},stale:{at:now-300001},off:{connected:false},locked:{connected:false,locked:true}}
  for(const [want,x] of Object.entries(cases)){assert.equal(key(x),want);assert.notEqual(shareState({...ok,...x}).title,'Delt',want)}
  // A stop comes before the queue, and says what to do.
  assert.equal(key({state:'failed',code:403,waiting:1}),'failed');assert.equal(shareState({...ok,state:'failed',code:403,waiting:1}).small,'Trenger ny nøkkel')
  assert.equal(shareState({...ok,state:'failed',code:0,waiting:1}).small,'1 venter')
  assert.match(shareState({...ok,waiting:1}).text,/^1 endring venter/);assert.match(shareState({...ok,waiting:2}).text,/^2 endringer venter/)
})

test('a receipt belongs to exactly one queued revision and never replaces the owner’s text',async()=>{
  const ws=await openWorkspace(memoryDriver()),hub=fixture(),r=await idea(ws,'Endre vingene')
  await sync(ws,hub)
  const msg={type:'reply',id:'reply-reading',thought:r.id,sourceUpdated:r.updated,state:'read',by:'Claude'}
  hub.files().set(recordPath(msg),{content:JSON.stringify({...msg,updated:r.updated}),sha:'fixture-reading'})
  await sync(ws,hub)
  assert.equal(ws.get(msg.id)?.state,'read')
  assert.equal(ws.get(r.id).text,r.text)
  assert.equal(queue(hub.files()).pending[0].updated,r.updated)
  const {replyFor}=await import('../docs/development-center/replies.mjs')
  assert.equal(replyFor(ws,r)?.by,'Claude')
  const changed=await ws.edit(r.id,{text:'Endre halen'})
  await sync(ws,hub)
  assert.equal(replyFor(ws,changed),null)
  for(const patch of [{by:''},{state:'review'},{state:'question'},{state:'ready'},{state:'broken'},{sourceUpdated:'wrong'}]){
    const {id,...rest}=msg
    await assert.rejects(ws.save('reply',{...rest,...patch}))
  }
})

test('ready requires a newer, different, shared file of the requested model',async()=>{
  const {replyFor}=await import('../docs/development-center/replies.mjs')
  const ws=await openWorkspace(memoryDriver()),repo='test/refs'
  const shared=async(type,data)=>{
    const record=await ws.save(type,data)
    await ws.sent(record,'fixture-'+record.id,repo)
    return record
  }
  const asset=await shared('asset',{title:'Drage'})
  const version=(hash,patch={})=>shared('version',{lab:'assets',asset:asset.id,category:'other',files:[{hash,role:'model',ext:'glb',bytes:5}],...patch})
  const a='a'.repeat(64),b='b'.repeat(64),old=await version(a)
  const request=await shared('thought',{context:'modell/'+asset.id,state:'queued',asset:asset.id,version:old.id,sha256:a,text:'Vinge'})
  const reply={thought:request.id,sourceUpdated:request.updated,by:'Claude',state:'ready'}
  const files=new Set(['files/'+b+'.glb','files/'+a+'.glb']),ready=()=>replyFor(ws,request,files)?.version
  const added=new Date(Date.parse(request.updated)+1).toISOString()
  for(const v of [old,await version(b,{added:old.added}),await version(a,{added}),await version(b,{added,asset:'asset-other'}),await version(b,{added,kind:'turnaround'})]){
    await shared('reply',{...reply,version:v.id})
    assert.equal(ready(),undefined)
  }
  const next=await version(b,{added})
  const ack=await shared('reply',{...reply,version:next.id})
  assert.equal(replyFor(ws,request,new Set()),null)
  assert.equal(ready(),next.id)
  await ws.sent(ack,'other','other/repo')
  assert.equal(ready(),undefined)
})

test('keeping both saves the second text as a note, without sending or changing the original',async()=>{
  const driver=memoryDriver(),ws=await openWorkspace(driver)
  const first=await idea(ws,'Mer lys','note')
  const other={...first,text:'Mindre lys',state:'queued',approval:'approval-old',history:[{text:'Utkast'}]}
  await ws.restoreConflict(other);await ws.restoreConflict({...other,text:'Rød sol'})
  const [choice]=ws.conflicts()
  await ws.resolveThought(choice,'both')
  const seen=await openWorkspace(driver)
  assert.deepEqual(seen.get(first.id),first)
  const [copy]=seen.all('thought',r=>r.id!==first.id)
  assert.equal(copy.text,other.text);assert.equal(copy.context,other.context)
  assert.equal(copy.state,'note');assert.equal(copy.approval,undefined)
  assert.deepEqual(copy.history,other.history)
  assert.deepEqual(seen.conflicts().map(x=>x.lost.text),['Rød sol'])
  await assert.rejects(ws.resolveThought(choice,'both'))
  assert.equal(ws.all('thought').length,2)
  const remote=fixture()
  await sync(seen,remote)
  assert.deepEqual(queue(remote.files()).pending,[])
  const second=await openWorkspace(memoryDriver())
  await sync(second,remote)
  assert.deepEqual(second.all('thought').map(r=>r.text).sort(),['Mer lys','Mindre lys'])
})

test('a stale choice or failed second write cannot remove another note',async()=>{
  const driver=memoryDriver(),ws=await openWorkspace(driver),r=await idea(ws,'Først')
  await ws.restoreConflict({...r,text:'Andre'})
  const [prior]=ws.conflicts(),tab=await openWorkspace(driver)
  await tab.edit(r.id,{text:'Siste'})
  for(const choice of ['current','other','both'])await assert.rejects(ws.resolveThought(prior,choice),/på nytt/)
  const failing=await openWorkspace({...driver,update:(s,k,edit)=>driver.update(s,k,row=>edit(row,()=>{throw Error('quota')}))})
  await assert.rejects(failing.resolveThought(failing.conflicts()[0],'both'),/plass/)
  const reopened=await openWorkspace(driver)
  assert.equal(reopened.get(r.id).text,'Siste');assert.equal(reopened.conflicts()[0].lost.text,'Andre')
  await reopened.resolveThought(reopened.conflicts()[0],'other')
  assert.equal(reopened.get(r.id).text,'Andre');assert.deepEqual(reopened.conflicts(),[])
})

test('a backup conflict with a deletion can be copied without reviving the original or assigning work',async()=>{
  const ws=await openWorkspace(memoryDriver()),updated=new Date().toISOString()
  const copy={type:'thought',id:'thought-old',context:'bygg',state:'confirmed',text:'Vindmølle',take:'Mølle',by:'Claude',updated}
  await ws.restoreConflict(copy,{...copy,deleted:true})
  const id=await ws.resolveThought(ws.conflicts()[0],'both')
  assert.equal(ws.get(copy.id),null);assert.equal(ws.row(copy.id).dirty,false)
  assert.equal(ws.get(id).state,'note');assert.equal(ws.get(id).history[0].take,copy.take)
  assert.equal(ws.all('assignment').length,0);assert.deepEqual(ws.conflicts(),[])
})

test('separate answers retire only their matching revision, without replacing the comment',async()=>{
  const ws=await openWorkspace(memoryDriver()),hub=fixture(),r=await idea(ws,'Original tekst')
  await sync(ws,hub)
  const answer={type:'reply',id:'reply-check',thought:r.id,sourceUpdated:r.updated,state:'question',by:'Claude',
    take:'Mener du fargen?',topics:['gameplay/combat'],schema:1,updated:r.updated}
  hub.files().set(recordPath(answer),{content:JSON.stringify(answer),sha:'fixture-answer'})
  await sync(ws,hub)
  assert.equal(queue(hub.files()).pending.length,0)
  assert.equal(read(hub.files(),recordPath(r)).text,'Original tekst')
  assert.equal(ws.get(r.id).state,'queued')
  const {answered}=await import('../docs/development-center/replies.mjs')
  assert.equal(answered(ws,r).state,'question')
  assert.deepEqual(answered(ws,r).topics,['gameplay/combat'])
  const changed=await ws.edit(r.id,{text:'Original tekst med mitt tillegg'})
  await sync(ws,hub)
  assert.equal(answered(ws,changed).state,'queued')
  assert.equal(queue(hub.files()).pending[0].updated,changed.updated)
  assert.equal(read(hub.files(),recordPath(r)).text,changed.text)
})

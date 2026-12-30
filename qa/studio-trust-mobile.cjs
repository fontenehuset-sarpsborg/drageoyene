// Does Studio say what is true? Sharing, answers, keys, links and the frame around
// a dragon, against a synthetic private repo. No real key, model or answer is used.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const {mkdir}=require('node:fs/promises')
const {server,hub,quiet}=require('./portal-stage.cjs')

const sample=Buffer.from('o triangle\nv 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n')
const synthetic=bytes=>({role:'model',name:'x.obj',ext:'obj',hash:require('node:crypto').createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length})
const at='2026-12-29T20:00:00.000Z'
const asset={type:'asset',id:'asset-trust',schema:1,added:at,updated:at,title:'Prøvedrage',category:'architecture',arch:'classic',age:'adult',tags:[],refs:[]}
const version={type:'version',id:'version-trust-b',schema:1,added:at,updated:at,lab:'assets',asset:asset.id,letter:'B',name:'Prøvedrage B',stage:'testing',category:'architecture',arch:'classic',age:'adult',by:'Test',
  files:[synthetic(sample)]}
const link='#modell/'+asset.id+'?v='+version.id
const row=r=>Buffer.from(JSON.stringify(r,null,1)+'\n')
const file=r=>'workspace/'+r.type+'/'+r.id+'.json'

;(async()=>{
  await mkdir('qa-results',{recursive:true})
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const url='http://127.0.0.1:'+server.address().port+'/docs/development-center/'
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}
  // One switch per thing GitHub can do to us.
  async function open(git,{gate={},key='old-key',hash='',connected=true,width=390,height=844}={}){
    const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,serviceWorkers:'block',locale:'nb-NO'})
    await ctx.route('https://api.github.com/**',async r=>{
      const q=r.request(),refuse=(status)=>r.fulfill({status,headers:cors,contentType:'application/json',body:'{}'})
      if(q.method()==='OPTIONS')return git.serve(r)
      if(gate.key&&q.headers().authorization!=='Bearer '+gate.key)return refuse(401)
      if(gate.readOnly&&q.method()!=='GET')return refuse(403)
      if(gate.hold&&q.url().includes(gate.hold))await gate.until
      return git.serve(r)
    })
    await quiet(ctx)
    if(connected)await ctx.addInitScript(key=>{if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');sessionStorage.setItem('dragon-isles-reference-shelf',JSON.stringify({repo:'test/refs',key}))}},key)
    const p=await ctx.newPage(),errors=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message))
    await p.goto(url+hash);return {ctx,p,errors}
  }
  const header=p=>p.locator('.header-sync'),synced=p=>p.waitForFunction(()=>document.querySelector('.header-sync').innerText.includes('Delt'))
  const noSideways=async p=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'sideways scroll')
  try{
    // A link that reaches the phone before the model does.
    const git=hub();git.seedFile('files/'+version.files[0].hash+'.obj',sample);git.seedFile(file(version),row(version));const sha=git.seedFile(file(asset),row(asset))
    let release;const gate={hold:sha,until:new Promise(ok=>{release=ok})}
    const a=await open(git,{gate,hash:link}),p=a.p
    await p.getByRole('heading',{name:'Henter modellen …'}).waitFor()
    assert.equal(await p.getByText('Fant ikke modellen').count(),0)
    release();await p.getByRole('heading',{name:'Prøvedrage'}).first().waitFor()
    await synced(p);assert.match(await header(p).getAttribute('aria-label'),/^Deling: Delt\. Sjekket nå/)
    // The files come in any order. The model first, then its version.
    const late=git.files().get(file(version))
    for(const hash of [link,'#modell/'+asset.id]){
      let let_go;const o=await open(git,{gate:{hold:late,until:new Promise(ok=>{let_go=ok})},hash}),l=o.p
      await l.waitForFunction(async id=>(await (await import('./studio.mjs')).studio()).get(id)?.type==='asset',asset.id)
      await l.waitForTimeout(300);await l.getByRole('heading',{name:'Henter modellen …'}).waitFor()
      let_go();await l.locator('#vurdering').getByRole('button',{name:'Ja, jobb videre',exact:true}).waitFor()
      assert.deepEqual(o.errors,[]);await o.ctx.close()
    }
    // A link names one version. Another is never opened, and never approved, in its place.
    const only=await open(git,{hash:'#modell/'+asset.id+'?v=version-trust-c'}),y=only.p
    await y.getByRole('heading',{name:'Fant ikke denne versjonen'}).waitFor();assert.equal(await y.getByRole('button',{name:'Ja, jobb videre',exact:true}).count(),0)
    const badFile=Buffer.from('broken'),third={...version,id:'version-trust-c',letter:'C',name:'Prøvedrage C',files:[synthetic(badFile)]}
    git.seedFile('files/'+third.files[0].hash+'.obj',badFile);git.seedFile(file(third),row(third))
    await y.getByRole('button',{name:'Prøv igjen'}).click();await y.getByText('Du kan svare når modellen er åpen i 3D.').waitFor()
    await y.locator('.screen .viewnote').filter({hasNotText:'Henter'}).waitFor()
    assert.equal(await y.getByRole('button',{name:'Ja, jobb videre',exact:true}).count(),0)
    assert.deepEqual(only.errors,[]);await only.ctx.close()
    const gone=await open(git,{hash:'#modell/asset-nowhere'})
    await gone.p.getByRole('heading',{name:'Fant ikke modellen'}).waitFor();await gone.p.getByRole('button',{name:'Prøv igjen'}).waitFor();await gone.ctx.close()
    console.log('PASS a link waits for its model, and says so when there is none')

    // An answer that GitHub refuses is never called shared.
    gate.readOnly=true
    const review=p.locator('#vurdering')
    await review.getByRole('button',{name:'Ja, jobb videre',exact:true}).click()
    await review.getByText(/lagret her, men ikke delt ennå/).waitFor()
    await p.waitForFunction(()=>document.querySelector('.header-sync').innerText.includes('Får ikke delt'))
    assert.equal(await review.getByText('Svaret er delt.').count(),0)
    await p.screenshot({path:'qa-results/trust-not-shared.png'})
    await p.evaluate(()=>{location.hash='lagring'});await p.getByText(/Får ikke delt akkurat nå/).first().waitFor()
    assert.equal(await p.getByText(/Alt på denne enheten er delt/).count(),0)
    await p.getByText('Mistet telefonen?').waitFor();await noSideways(p)
    gate.readOnly=false
    await p.getByRole('button',{name:'Synkroniser nå'}).click();await p.getByText(/^Synkronisert\./).waitFor()
    await p.evaluate(h=>{location.hash=h},link);await review.getByText('Svaret er delt.').waitFor()
    console.log('PASS an answer says when it has left the phone, and when it has not')

    // A yes on its own cannot license derivatives. Confirm separately on this exact version.
    const reuse=()=>p.evaluate(async ({asset,version})=>{
      const ws=await (await import('./studio.mjs')).studio()
      const pages=await (await import('./pipeline/ai.mjs')).assetPages(ws)
      const model=JSON.parse(pages['assets/'+asset+'.json'])
      return {selected:model.versions.find(v=>v.id===version).reuseApproved,latest:model.reuseApproved,current:model.current}
    },{asset:asset.id,version:version.id})
    assert.deepEqual(await reuse(),{selected:false,latest:false,current:third.id})
    for(const width of [320,390]){
      await p.setViewportSize({width,height:width===320?568:844})
      await review.getByRole('button',{name:'Kan brukes til nye ting'}).click()
      await p.getByRole('button',{name:'Tillat gjenbruk'}).waitFor();await noSideways(p)
      await p.screenshot({path:'qa-results/permit-'+width+'.png'})
      if(width===320)await p.locator('dialog').getByRole('button',{name:'Lukk',exact:true}).click()
      else await p.getByRole('button',{name:'Tillat gjenbruk'}).click()
      await p.waitForFunction(()=>!document.querySelector('dialog.sheetbox')&&!history.state?.sheet)
      assert.deepEqual(await reuse(),{selected:width===390,latest:false,current:third.id})
    }
    await review.getByText('Du har tillatt gjenbruk av denne versjonen.').waitFor()
    console.log('PASS granting reuse is explicit, separate and cancellable')

    // Undo puts the model back where it waited for the owner.
    await p.getByText('Godkjent av deg').first().waitFor()
    await review.getByRole('button',{name:'Angre',exact:true}).click()
    await p.locator('.sheetbox button.gold').click()
    await review.getByRole('button',{name:'Ja, jobb videre',exact:true}).waitFor()
    const after=await p.evaluate(async id=>{const s=await import('./studio.mjs'),w=await s.studio();return {stage:w.get(id).stage,last:w.all('approval')[0]}},version.id)
    assert.deepEqual(await reuse(),{selected:false,latest:false,current:third.id})
    assert.equal(after.stage,'testing');assert.equal(after.last.verdict,'withdrawn');assert.equal(after.last.to,'testing')
    assert.match(await review.locator('.journey li').filter({hasText:'Klar for at du ser på den'}).getAttribute('class'),/done/)
    // Also after a round of changes: asked for, taken up again, approved, undone.
    const tap=async(name,text)=>{await review.getByRole('button',{name,exact:true}).click();if(text!==undefined){if(text)await p.locator('.sheetbox textarea').fill(text);await p.locator('.sheetbox button.gold').click()}}
    assert.equal(await review.getByText('Svaret er delt.').count(),0);await review.getByText(/^Svaret er trukket tilbake\./).waitFor()
    const stage=()=>p.evaluate(async id=>(await (await import('./studio.mjs')).studio()).get(id).stage,version.id)
    await tap('Endre noe','Prøve');await tap('Angre ønsket om endringer');await review.getByRole('button',{name:'Ja, jobb videre',exact:true}).waitFor();assert.equal(await stage(),'testing')
    await tap('Ja, jobb videre');await tap('Angre','')
    await review.getByRole('button',{name:'Ja, jobb videre',exact:true}).waitFor()
    assert.equal(await stage(),'testing')
    console.log('PASS undo returns the model to the owner, also after a round of changes')

    // The first change above was only saved. Sending is explicit, local first,
    // and may be acknowledged without changing the owner's original text.
    assert.equal(await p.evaluate(async()=>(await (await import('./studio.mjs')).studio()).all('thought').length),0)
    await synced(p);gate.readOnly=true
    const dialog=p.locator('dialog.sheetbox'),change='Endre bare denne vingen.'
    await tap('Endre noe')
    assert.equal(await dialog.locator('textarea').count(),1)
    await dialog.locator('textarea').fill(change)
    for(const width of [320,390]){
      await p.setViewportSize({width,height:width===320?568:844})
      await noSideways(p);await p.screenshot({path:'qa-results/send-'+width+'.png'})
    }
    await dialog.getByRole('button',{name:'Send til AI'}).click()
    await review.getByText(/Venter på deling/).waitFor()
    assert.equal(await review.getByText(/Sendt til delt AI-kø/).count(),0)
    const sync=()=>p.evaluate(async()=>{const s=await import('./studio.mjs');await s.quietSync(await s.studio())})
    gate.readOnly=false;await sync()
    await review.getByText(/Sendt til delt AI-kø/).waitFor()
    const stored=path=>JSON.parse(git.blobs.get(git.files().get(path))),[entry]=stored('design/QUEUE.json').pending
    const request=stored(entry.path)
    assert.equal(request.version,version.id);assert.equal(request.asset,asset.id);assert.equal(request.text,change)
    assert.equal(request.sha256,version.files[0].hash);assert.equal(request.updated,entry.updated)
    assert.equal(stored('workspace/approval/'+request.approval+'.json').comment,change)
    const read={type:'reply',id:'reply-wings',thought:request.id,sourceUpdated:request.updated,state:'read',by:'Claude',updated:new Date().toISOString()}
    git.seedFile(file(read),row(read));await sync()
    await review.getByText(/Lest av Claude/).waitFor()
    const answer=stored('workspace/approval/'+request.approval+'.json')
    const receipt={...read,thought:answer.id,id:'reply-answer',sourceUpdated:answer.updated,by:'ChatGPT'}
    git.seedFile(file(receipt),row(receipt));await sync()
    await review.getByText(/Lest av ChatGPT/).waitFor({timeout:5000})
    const nextBytes=Buffer.from(sample.toString().replace('v 1','v 2')),now=new Date().toISOString()
    const next={...version,id:'version-trust-d',letter:'D',added:now,updated:now,files:[synthetic(nextBytes)]}
    git.seedFile('files/'+next.files[0].hash+'.obj',nextBytes);git.seedFile(file(next),row(next))
    git.seedFile(file(read),row({...read,state:'ready',version:next.id,updated:now}));await sync()
    const ready='a[href="#modell/'+asset.id+'?v='+next.id+'"]'
    await review.locator(ready).filter({hasText:'Ny versjon klar'}).waitFor()
    await p.locator('details.ideas>summary').click()
    await p.locator('article[data-thought] '+ready).filter({hasText:'Ny versjon klar'}).waitFor()
    await tap('Angre ønsket om endringer');await review.getByRole('button',{name:'Ja, jobb videre',exact:true}).waitFor()
    await synced(p);assert.equal(stored('design/QUEUE.json').pending.length,0)
    const comments=p.locator('#kommentarer')
    await comments.locator('summary').click()
    await comments.locator('textarea').fill('Kontroller halen')
    await comments.getByRole('button',{name:'Send til AI'}).click()
    await comments.getByText(/Sendt til delt AI-kø/).waitFor()
    const note=stored(stored('design/QUEUE.json').pending[0].path)
    assert.equal(note.version,version.id);assert.equal(note.text,'Kontroller halen');assert.equal(note.approval,undefined)
    assert.equal(stored(entry.path).text,change)
    const question={...read,id:'reply-tail',thought:note.id,sourceUpdated:note.updated,state:'question',take:'Bare spissen?',updated:new Date().toISOString()}
    git.seedFile(file(question),row(question));await sync()
    await p.locator('[data-thought="'+note.id+'"]').getByText('Bare spissen?',{exact:true}).waitFor({timeout:5000})
    assert.equal(stored(file(note)).text,'Kontroller halen')
    assert.equal(stored('design/QUEUE.json').pending.length,0)
    console.log('PASS model changes use the shared queue and an exact receipt')

    // A damaged comment is left alone while everything else is shared.
    await synced(p)
    const bad='workspace/thought/thought-damaged.json';git.seedFile(bad,Buffer.from('{broken'))
    await review.getByRole('button',{name:'Ja, jobb videre',exact:true}).click();await review.getByText('Svaret er delt.').waitFor()
    assert.equal(git.blobs.get(git.files().get(bad)).toString(),'{broken')
    await p.evaluate(()=>{location.hash='lagring'});await p.getByText(/1 kommentar i den delte mappen kan ikke leses/).first().waitFor()
    console.log('PASS a damaged comment stops nothing else')

    // A real saved draft travels both ways. Work in progress and unreadable rows stay local.
    const {fresh}=await import('../production/apps/dragon-creator-ui/drafts.mjs')
    const {checkRecord}=await import('../production/apps/dragon-creator-ui/library.mjs')
    const draft=checkRecord({id:'dragon local / 9',v:2,name:'Frost',time:22,made:12,draft:fresh('adult'),tags:['test'],
      versions:[{time:14,draft:{...fresh('adult'),size:0}}],folder:'Vinter',favourite:true,rev:1})
    const writeDraft=(page,d)=>page.evaluate(d=>new Promise((ok,no)=>{
      const r=indexedDB.open('dragon-creator-library',1)
      r.onupgradeneeded=()=>{for(const t of ['drafts','work','pictures','meta'])r.result.createObjectStore(t)}
      r.onerror=no;r.onsuccess=()=>{const t=r.result.transaction(['drafts','work'],'readwrite')
        t.objectStore('drafts').put(d,d.id);t.objectStore('drafts').put({id:'x'},'x');t.objectStore('work').put({note:'private work'},'work')
        t.oncomplete=()=>{r.result.close();const channel=new BroadcastChannel('dragon-creator-library');channel.postMessage(d.id);channel.close();ok()}}
    }),d)
    const saved=page=>page.evaluate(()=>new Promise((ok,no)=>{
      const r=indexedDB.open('dragon-creator-library',1);r.onerror=no
      r.onsuccess=()=>{const db=r.result;if(!db.objectStoreNames.contains('drafts')){db.close();return ok([])}
        const q=db.transaction('drafts').objectStore('drafts').getAll();q.onsuccess=()=>{db.close();ok(q.result)}}
    }))
    await writeDraft(p,draft)
    const pack=await p.evaluate(async()=>{
      const s=await import('./studio.mjs'),b=await s.backup(await s.studio())
      return (await s.verifyBackup(b)).records.filter(r=>r.type==='dragon')
    })
    assert.equal(pack.length,1);assert.equal(pack[0].data.versions.length,1);assert.equal(pack[0].data.rev,undefined)
    await sync()
    assert.equal(stored(file(pack[0])).data.name,'Frost')
    const other=await open(git,{width:320,height:568,hash:'#lagring'})
    await other.p.evaluate(async()=>{const s=await import('./studio.mjs');await s.quietSync(await s.studio())})
    assert.equal((await saved(other.p))[0].name,'Frost')
    await writeDraft(other.p,{...draft,name:'Isvind',rev:2})
    await other.p.waitForFunction(async()=>{const ws=await (await import('./studio.mjs')).studio();return ws.all('dragon').some(r=>r.data.name==='Isvind')})
    await other.p.evaluate(async()=>{const s=await import('./studio.mjs');await s.quietSync(await s.studio())})
    await sync()
    assert.equal((await saved(p)).find(x=>x.id===draft.id).name,'Isvind')
    await other.ctx.close()
    const copy=await p.evaluate(async()=>{const s=await import('./studio.mjs');return [...new Uint8Array(await (await s.backup(await s.studio())).arrayBuffer())]})
    const empty=await open(hub(),{connected:false,hash:'#lagring'})
    await empty.p.evaluate(async bytes=>{const s=await import('./studio.mjs');await s.restore(await s.studio(),new Blob([new Uint8Array(bytes)]))},copy)
    assert.equal((await saved(empty.p))[0].name,'Isvind')
    assert.equal((await saved(empty.p)).length,1)
    await empty.ctx.close()
    await p.evaluate(()=>{location.hash='mer'});await p.evaluate(()=>{location.hash='lagring'})
    const libraryInfo=p.getByText(/Mine drager.*sikkerhetskopien/).first()
    await libraryInfo.waitFor();await libraryInfo.evaluate(node=>node.scrollIntoView({block:'center'}));await noSideways(p)
    await p.screenshot({path:'qa-results/trust-storage.png'})
    assert.deepEqual(a.errors,[]);await a.ctx.close()
    console.log('PASS saved dragons sync in two directions and restore offline, including history')

    // The key runs out. Home says why, that nothing is lost, and takes a new one.
    for(const width of [390,320]){
      const keys={key:'new-key'},b=await open(git,{gate:keys,width,height:width===320?568:844}),h=b.p
      await h.getByRole('heading',{name:'Nøkkelen virker ikke lenger'}).waitFor()
      assert.match(await header(h).innerText(),/Trenger ny nøkkel[^]*Får ikke delt/);await noSideways(h)
      // Same refusal, another edit on the device. No focus change or retry required.
      await h.evaluate(async()=>{
        const ws=await (await import('./studio.mjs')).studio()
        await ws.save('seen',{id:'seen-'+'1'.repeat(56),state:'read'})
      })
      await h.locator('.keynotice').getByText(/1 endring ligger/).waitFor({timeout:3000})
      await h.screenshot({path:'qa-results/trust-key-'+width+'.png'})
      await h.getByLabel('Ny nøkkel',{exact:true}).fill('wrong');await h.getByRole('button',{name:'Bruk ny nøkkel'}).click()
      await h.locator('.keynotice').getByText('Nøkkelen ble ikke godtatt. Sjekk at du kopierte hele.').waitFor()
      const soon=new Date(Date.now()+3*864e5).toISOString().slice(0,10)
      await h.getByLabel('Ny nøkkel',{exact:true}).fill('new-key');await h.getByLabel(/^Går ut/).fill(soon);await h.getByRole('button',{name:'Bruk ny nøkkel'}).click()
      await h.waitForFunction(()=>document.querySelector('.header-sync').innerText.includes('Delvis delt'));await h.getByRole('heading',{name:/^Nøkkelen går ut om [234] dager$/}).waitFor()
      assert.equal(await h.evaluate(()=>JSON.stringify([{...localStorage},{...sessionStorage}]).includes('new-key')),false)
      assert.deepEqual(b.errors,[]);await b.ctx.close()
    }
    console.log('PASS a key that has stopped can be replaced on Home, and one that will stop is announced')

    // A lost signal is not a new key, and a new try never wipes what is being typed.
    const drop={key:'new-key'},n=await open(git,{gate:drop}),k=n.p,box=k.locator('.keynotice'),word=k.getByLabel('Ny nøkkel',{exact:true})
    await box.getByRole('heading',{name:'Nøkkelen virker ikke lenger'}).waitFor();await word.fill('half-typed')
    await n.ctx.setOffline(true);await k.waitForFunction(()=>document.querySelector('.header-sync').innerText.includes('Uten nett'))
    await n.ctx.setOffline(false);await k.waitForFunction(()=>document.querySelector('.header-sync').innerText.includes('Trenger ny nøkkel'))
    assert.equal(await word.inputValue(),'half-typed');await box.getByRole('heading',{name:'Nøkkelen virker ikke lenger'}).waitFor()
    await k.locator('h1').first().click()
    await k.evaluate(async()=>{const s=await import('./studio.mjs');await s.quietSync(await s.studio())})
    assert.equal(await word.inputValue(),'half-typed')
    // The words follow what is true, back and forth. The field is left alone.
    const again=()=>k.evaluate(async()=>{const s=await import('./studio.mjs');await s.quietSync(await s.studio())})
    drop.key='old-key';await again();await box.getByRole('heading',{name:'Nøkkelen virker igjen'}).waitFor()
    drop.key='new-key';await again();await box.getByRole('heading',{name:'Nøkkelen virker ikke lenger'}).waitFor()
    assert.equal(await word.inputValue(),'half-typed')
    await word.fill('new-key');await k.getByRole('button',{name:'Bruk ny nøkkel'}).click()
    await k.waitForFunction(()=>!document.querySelector('.keynotice').childElementCount&&/[Dd]elt/.test(document.querySelector('.header-sync').innerText))
    assert.deepEqual(n.errors,[]);await n.ctx.close();console.log('PASS a refused key stays explained through a lost signal, and typed text is kept')

    // Slow is not broken. The notice says so, and the page still arrives.
    const slow=await open(git,{connected:false}),w=slow.p;let go;const later=new Promise(ok=>{go=ok})
    await w.clock.install();await slow.ctx.route('**/knowledge.mjs',async r=>{await later;await r.continue()});await w.reload({waitUntil:'commit'})
    await w.getByText('Henter').first().waitFor().catch(()=>{});await w.waitForFunction(()=>document.querySelector('script[type=module]'));await w.clock.runFor(16000)
    await w.getByRole('heading',{name:'Dette tar lengre tid enn vanlig'}).waitFor();assert.equal(await w.getByText('Fikk ikke hentet siden').count(),0)
    go();await w.locator('.feature').waitFor();assert.equal(await w.getByText('Dette tar lengre tid').count(),0)
    await slow.ctx.close();console.log('PASS a slow start is called slow, and the page replaces it')

    // One lost start-up file must not leave the owner looking at a loading text.
    const lost=await open(git,{connected:false}),q=lost.p
    await lost.ctx.route('**/knowledge.mjs',r=>r.abort());await q.reload()
    await q.getByRole('heading',{name:'Fikk ikke hentet siden'}).waitFor();await q.screenshot({path:'qa-results/trust-start.png'})
    // It is still broken after the time that a slow page is given.
    await q.clock.install();await q.reload();await q.getByRole('heading',{name:'Fikk ikke hentet siden'}).waitFor();await q.clock.runFor(16000)
    assert.equal(await q.getByRole('heading',{name:'Fikk ikke hentet siden'}).count(),1)
    // A file from another release arrives, but does not fit.
    await lost.ctx.unroute('**/knowledge.mjs');await lost.ctx.route('**/knowledge.mjs',r=>r.fulfill({contentType:'text/javascript',body:'export const other=1'}));await q.reload()
    await q.getByRole('heading',{name:'Fikk ikke hentet siden'}).waitFor()
    await lost.ctx.unroute('**/knowledge.mjs');await q.getByRole('button',{name:'Prøv igjen'}).click();await q.locator('.feature').waitFor()
    await lost.ctx.close();console.log('PASS a failed start is explained and can be tried again')

    // The whole model fits the picture, whatever its shape, on a phone and across it.
    for(const [width,height] of [[390,844],[320,568],[844,390]]){
      const f=await open(hub(),{connected:false,width,height}),v=f.p
      await v.locator('.feature').waitFor()
      const seen=await v.evaluate(async()=>{
        const T=await import('./assets.mjs').then(m=>m.loadEngine()),box=T.openInspector().then(m=>m.createInspector()),view=await box
        const host=document.createElement('div');host.className='ap-stage';host.style.cssText='position:relative;width:100%';const screen=document.createElement('div');screen.className='screen';screen.append(view.el);host.append(screen);document.querySelector('main').replaceChildren(host)
        const reader=await T.openFiles(),out=[]
        // A plain box as a GLB: long, tall and wide bodies.
        const glb=([x,y,z],up=0)=>{
          const pos=new Float32Array([-x,0,-z,x,0,-z,x,y,-z,-x,y,-z,-x,0,z,x,0,z,x,y,z,-x,y,z]),idx=new Uint16Array([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,6,2,3,7,6,1,2,6,1,6,5,0,4,7,0,7,3])
          // "up" gives it a clip that climbs and leans out to the side.
          const keys=new Float32Array([0,.5,1, 0,0,0, up/2,up,0, 0,up,up/2]),still=pos.byteLength+idx.byteLength
          const bin=new Uint8Array(still+(up?keys.byteLength:0));bin.set(new Uint8Array(pos.buffer));bin.set(new Uint8Array(idx.buffer),pos.byteLength);if(up)bin.set(new Uint8Array(keys.buffer),still)
          const json={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0},indices:1}]}],buffers:[{byteLength:bin.length}],
            bufferViews:[{buffer:0,byteLength:pos.byteLength},{buffer:0,byteOffset:pos.byteLength,byteLength:idx.byteLength}],accessors:[{bufferView:0,componentType:5126,count:8,type:'VEC3',min:[-x,0,-z],max:[x,y,z]},{bufferView:1,componentType:5123,count:36,type:'SCALAR'}]}
          if(up){json.nodes[0].name='body'
            json.bufferViews.push({buffer:0,byteOffset:still,byteLength:12},{buffer:0,byteOffset:still+12,byteLength:36})
            json.accessors.push({bufferView:2,componentType:5126,count:3,type:'SCALAR',min:[0],max:[1]},{bufferView:3,componentType:5126,count:3,type:'VEC3'})
            json.animations=[{name:'flight',samplers:[{input:2,output:3}],channels:[{sampler:0,target:{node:0,path:'translation'}}]}]}
          let t=JSON.stringify(json);t+=' '.repeat((4-t.length%4)%4);const j=new TextEncoder().encode(t),all=new ArrayBuffer(28+j.length+bin.length),d=new DataView(all)
          ;[0x46546c67,2,all.byteLength,j.length,0x4e4f534a].forEach((n,i)=>d.setUint32(i*4,n,true));new Uint8Array(all,20).set(j);d.setUint32(20+j.length,bin.length,true);d.setUint32(24+j.length,0x004e4942,true);new Uint8Array(all,28+j.length).set(bin)
          return new Blob([all])
        }
        for(const [name,size] of Object.entries({long:[.4,.6,2.4],tall:[.4,2.6,.5],wide:[2.4,.7,.4]}))for(const angle of ['threequarter','front','right','top']){
          const opened=await reader.openModel(glb(size),'x.glb',new Map())
          view.show([{source:{type:'file',...opened},name:''}]);view.settings({ground:false,light:'flat'});view.view(angle);view.fit()
          const canvas=view.el.querySelector('canvas')
          const px=await new Promise(ok=>{const look=()=>{
            const c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height;const g=c.getContext('2d');g.drawImage(canvas,0,0);const d=g.getImageData(0,0,c.width,c.height).data
            let l=c.width,r=-1,t=c.height,b=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>8){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}
            ok({l:l/c.width,r:1-(r+1)/c.width,t:t/c.height,b:1-(b+1)/c.height})};view.firstPaint(look)})
          out.push({name,angle,...px});view.close()
        }
        // The same frame must hold the body all the way through a move, also after «Hele dragen».
        const rises=await reader.openModel(glb([.8,1,1],2.5),'x.glb',new Map())
        view.show([{source:{type:'file',...rises},name:''}]);view.settings({ground:false,light:'flat'});view.view('threequarter');view.clip('flight');view.play(false);view.fit()
        const edge={l:1,r:1,t:1,b:1}
        for(const at of [0,.25,.5,.75,.99]){
          view.seek(at)
          const px=await new Promise(ok=>view.firstPaint(()=>{const canvas=view.el.querySelector('canvas'),c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height;const g=c.getContext('2d');g.drawImage(canvas,0,0);const d=g.getImageData(0,0,c.width,c.height).data
            let l=c.width,r=-1,t=c.height,b=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>8){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}
            ok({l:l/c.width,r:1-(r+1)/c.width,t:t/c.height,b:1-(b+1)/c.height})}))
          for(const k in edge)edge[k]=Math.min(edge[k],px[k])
        }
        view.close();out.push({name:'flying',angle:'threequarter',...edge})
        return out
      })
      for(const s of seen){
        const tag=width+'x'+height+' '+s.name+' '+s.angle+' '+JSON.stringify(s)
        assert.ok(Math.min(s.l,s.r,s.t,s.b)>.005,'cut off: '+tag)
        assert.ok(Math.max(1-s.l-s.r,1-s.t-s.b)>.8,'too small: '+tag)
        assert.ok(Math.abs(s.l-s.r)<.12&&Math.abs(s.t-s.b)<.12,'off centre: '+tag)
      }
      await f.ctx.close()
    }
    console.log('PASS the whole model fills the picture from every angle and through a flight, on three screens')
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

// Full Studio, local synthetic repository and isolated browser profiles.
// No real credentials, push subscriptions, private accounts or game data.
const assert=require('node:assert/strict')
const {mkdir}=require('node:fs/promises')
const {setTimeout:pause}=require('node:timers/promises')
const {server,hub,quiet}=require('./portal-stage.cjs')
const browserName=process.env.QA_BROWSER||'chromium'
const engine=require('playwright')[browserName]

async function until(label,check){
  for(let i=0;i<200;i++){
    if(check())return
    await pause(100)
  }
  throw Error('Timed out: '+label)
}

// A separate, disconnected profile must be able to draft types without
// access to a dragon. An incorrect model must never unlock a preview.
async function classicAndTypes(p,base,shot){
  const home=async()=>{
    await p.locator('main a[href="#oversikt"]').first().click()
    await p.waitForSelector('main[data-page="oversikt"] .rig-hero')
  }
  const capture=async name=>{
    assert.equal(await p.locator('main h1').count(),1)
    await shot(p,name)
  }
  await p.goto(base+'#oversikt')
  await p.waitForSelector('.rig-hero')
  await p.evaluate(()=>localStorage.setItem('vindfarerne-save-1','untouched'))
  await p.locator('main a[href="#typer"]').first().click()
  const checks=p.locator('.type-card input[type=checkbox]')
  await p.waitForSelector('.type-card input[type=checkbox]:enabled')
  const total=await checks.count()
  assert.ok(total>=30)
  const selected=()=>p.locator('.type-card input:checked').evaluateAll(nodes=>nodes.map(c=>c.value).sort())
  const visible=p.locator('.type-card:visible')
  const recommendations=async expected=>{
    assert.deepEqual(await selected(),expected)
    const marked=await visible.filter({has:p.locator('.type-recommended:visible')}).count()
    if(!expected.length)await p.locator('#type-suggest').click()
    else await p.locator('#type-group').selectOption('recommended')
    assert.equal(await p.locator('#type-group').inputValue(),'recommended')
    const count=await visible.count()
    assert.equal(count,15)
    assert.equal(count,marked)
    assert.equal(await visible.filter({has:p.locator('.type-recommended:visible',{hasText:'Anbefalt'})}).count(),count)
    assert.deepEqual(await selected(),expected)
    if(!expected.length){
      await p.locator('#type-group').evaluate(e=>e.scrollIntoView({block:'start'}))
      await capture('type-recommended')
      await p.locator('.type-why summary').click()
      assert.match(await p.locator('.type-why').innerText(),/90 av 105/)
      await p.locator('.type-why summary').click()
    }
    await p.locator('#type-reset').click()
    assert.equal(await visible.count(),total)
    assert.deepEqual(await selected(),expected)
  }
  await capture('type-candidates')
  await recommendations([])
  for(const key of ['fire','water']){
    await p.locator('.type-card input[value="'+key+'"]').check()
    await p.locator('#type-save').filter({hasText:'Lagret på denne enheten.'}).waitFor()
  }
  await p.reload()
  await p.waitForSelector('.type-card input[type=checkbox]:enabled')
  await recommendations(['fire','water'])
  await p.locator('#type-selected').click()
  assert.equal(await p.locator('.type-card:visible').count(),2)
  await p.locator('#type-review').click()
  await capture('type-review')
  await p.locator('#type-attack').selectOption('water')
  await p.locator('#type-first').selectOption('fire')
  // isDisabled() follows the wrapping label to its select. Inspect the
  // actual disabled options and verify swapping a type clears a duplicate.
  const blocked=()=>p.locator('#type-second option:disabled').evaluateAll(opts=>opts.map(o=>o.value))
  assert.deepEqual(await blocked(),['fire'])
  await p.locator('#type-second').selectOption('water')
  assert.deepEqual(await p.locator('.type-result small').allTextContents(),['Åpent','Åpent'])
  assert.match(await p.locator('.type-concept strong').innerText(),/samme del/)
  await p.locator('#type-first').selectOption('water')
  assert.deepEqual(await blocked(),['water'])
  assert.equal(await p.locator('#type-second').inputValue(),'')
  assert.equal(await p.locator('.type-result small').count(),1)
  await p.locator('#type-second').selectOption('fire')
  assert.deepEqual(await p.locator('.type-result strong').allTextContents(),['Vann → Vann','Vann → Ild'])
  await p.locator('#type-second').selectOption({value:''})
  assert.equal(await p.locator('.type-result small').count(),1)
  await p.goto(base+'#typer?vis=anbefalte')
  await p.waitForSelector('#type-group option[value="recommended"]:checked',{state:'attached'})
  await p.waitForSelector('.type-card input[type=checkbox]:enabled')
  assert.equal(await visible.count(),15)
  assert.deepEqual(await selected(),['fire','water'])
  await home()
  await p.locator('main a[href="#classic"]').first().click()
  const classic=p.locator('.classic-studio')
  const tab=id=>classic.locator('.classic-tabs a[href="#classic/'+id+'"]')
  const active=async id=>{
    await classic.locator('.classic-tabs a[href="#classic/'+id+'"][aria-current=page]').waitFor()
    await classic.locator('.classic-source a[href="#lagring"]').waitFor()
  }
  await active('deler')
  const file=classic.locator('input[type=file][accept=".glb"]')
  await capture('classic-local')
  await classic.locator('.classic-tabs a[href="#playground/classic-adult-base@8"]').click()
  const modelTabs=p.locator('.rig-play .classic-tabs')
  await modelTabs.locator('a[href="#playground/classic-adult-base@8"][aria-current=page]').waitFor()
  await capture('classic-model')
  await modelTabs.locator('a[href="#classic/animasjon"]').click()
  await active('animasjon')
  for(const id of ['effekter','kamp']){
    await tab(id).click()
    await active(id)
  }
  // A matching filename and byte count do not establish identity.
  const model=require('../production/data/assets.json').assets.find(m=>m.id==='classic-adult-base'&&m.version===8)
  await file.setInputFiles({name:'classic-adult-base.glb',mimeType:'model/gltf-binary',buffer:Buffer.alloc(model.file.bytes)})
  await classic.locator('.classic-source [role=status]').filter({hasText:'Filen stemmer ikke'}).waitFor()
  assert.equal(await classic.locator('iframe').count(),0)
  await capture('classic-mismatch')
  await home()
  assert.equal(await p.evaluate(()=>localStorage.getItem('vindfarerne-save-1')),'untouched')
  assert.deepEqual(await p.evaluate(async hash=>{
    const ws=await (await import('./studio.mjs')).studio()
    const records=ws.rows().map(x=>x.record.type).filter(t=>['approval','decision','asset','version'].includes(t))
    return {records,cached:!!(await ws.file(hash))}
  },model.file.sha256),{records:[],cached:false})
  await p.context().close()
}
async function run(browser,base,width,height){
  const git=hub(),errors=[],contexts=[]
  const stamp=new Date().toISOString().slice(0,10).replaceAll('-','')
  const files=['working','working','working','waiting','failed'].map((state,i)=>{
    const id='synthetic-'+i,name=stamp+'-'+id+'.json'
    const row={id,state,who:'gpt',task:['Tester blikk','Tester vinger','Tester lys','Avventer valg','Lagring feilet'][i],
      step:i===4?'Venter på plass':'[2/5] Måler',updated:new Date(Date.now()-i*60000).toISOString()}
    return {type:'file',name,sha:git.seedFile('agents/'+name,Buffer.from(JSON.stringify(row)))}
  })
  const read=path=>{const blob=git.blobs.get(git.files().get(path));return blob&&JSON.parse(blob)}
  const queue=()=>read('design/QUEUE.json')||{pending:[],confirmed:[]}
  const report=step=>{
    const q=queue()
    for(const {path,updated} of q.pending){
      assert.equal(read(path).updated,updated)
      assert.equal(read(path).state,'queued')
    }
    console.log(browserName,width,step,JSON.stringify({pending:q.pending.length,confirmed:q.confirmed.length}))
  }
  async function open(connected){
    const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,isMobile:true,serviceWorkers:'block'})
    contexts.push(ctx)
    await ctx.route('**/*',r=>r.request().url().startsWith(base.split('/docs/')[0]+'/')?r.continue():r.abort())
    await ctx.route('https://api.github.com/repos/test/refs/**',git.serve)
    await ctx.route('https://api.github.com/repos/test/refs',git.serve)
    await ctx.route('https://api.github.com/repos/test/refs/contents/agents',r=>r.fulfill({json:files,headers:{'access-control-allow-origin':'*'}}))
    await quiet(ctx)
    const p=await ctx.newPage()
    p.setDefaultTimeout(15000)
    p.on('pageerror',e=>errors.push(e.message))
    if(connected)await p.addInitScript(()=>sessionStorage.setItem('dragon-isles-reference-shelf',JSON.stringify({repo:'test/refs',key:'fixture'})))
    return p
  }
  const shot=async(p,name)=>{
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'horizontal overflow at '+name)
    await p.screenshot({path:'qa-results/studio-'+browserName+'-'+width+'-'+name+'.png'})
  }
  const goto=(p,hash)=>p.evaluate(v=>{location.hash=v},hash)
  const body=p=>p.locator('details.ideas')
  const compose=p=>body(p).locator('.idea-thread > .idea-edit')
  const one=p=>p.locator('.choices input[value="1"]')
  const y=locator=>locator.evaluate(e=>Math.round(e.getBoundingClientRect().y+scrollY))
  const btn=(where,name)=>where.getByRole('button',{name,exact:true})
  const scope=(p,name)=>body(p).locator('.idea-scope button').filter({hasText:name})
  try{
    await classicAndTypes(await open(false),base,shot)
    const p=await open(false)
    await p.goto(base)
    await p.waitForSelector('.rig-hero')
    await shot(p,'home')
    const status=p.locator('.idea-focus a[href^="#lagring"]').first()
    await status.waitFor()
    console.log(width,'disconnected status y',await y(status))
    assert.ok(await y(status)<height)
    let taps=0
    const tap=async locator=>{await locator.click();taps++}
    await tap(p.locator('.idea-focus a[href="#ideer"]'))
    await tap(p.locator('main a[href="#bygg"]').first())
    await tap(p.locator('button[data-id="mill"]'))
    await tap(one(p))
    await tap(body(p).locator('summary').first())
    console.log(width,'taps from Home to mill level 1 comments:',taps)
    await compose(p).locator('textarea').fill('Utkast på møllen')
    await scope(p,'Alle bygninger').click()
    assert.equal(await compose(p).locator('textarea').inputValue(),'')
    await compose(p).locator('textarea').fill('Utkast på alle')
    await scope(p,'Denne bygningen').click()
    assert.equal(await compose(p).locator('textarea').inputValue(),'Utkast på møllen')
    const positions=[]
    for(const count of [0,5,30]){
      await p.evaluate(async n=>{
        const ws=await (await import('./studio.mjs')).studio()
        for(let i=ws.all('thought').length;i<n;i++)await ws.save('thought',{title:'Sungrain Mill',context:'bygg/mill',text:'Forslag '+i,state:'note',history:[]})
      },count)
      if(count)await body(p).getByText('Forslag '+(count-1),{exact:true}).waitFor()
      await scope(p,'Alle bygninger').click()
      assert.equal(await compose(p).locator('textarea').inputValue(),'Utkast på alle')
      positions.push(await y(compose(p).locator('textarea')))
      await body(p).evaluate(e=>e.scrollIntoView({block:'start'}))
      await shot(p,'notes-'+count)
      await scope(p,'Denne bygningen').click()
    }
    console.log(width,'general field y at 0/5/30',positions)
    assert.ok(Math.max(...positions)-Math.min(...positions)<55)
    const toIdeas=body(p).locator('a[href="#ideer"]').first()
    await toIdeas.scrollIntoViewIfNeeded()
    const scroll=await p.evaluate(()=>scrollY)
    await toIdeas.click()
    await p.locator('main a[href="#ideer?vis=ko"]').click()
    await p.locator('a[href="#ideer?vis=ko"][aria-current=page]').waitFor()
    await p.goBack()
    await p.locator('main a[href="#ideer?vis=ko"]').waitFor()
    await p.goBack()
    await p.waitForFunction(()=>document.querySelector('details.ideas')?.open&&document.querySelector('.choices input:checked')?.value==='1')
    assert.equal(await compose(p).locator('textarea').inputValue(),'Utkast på møllen')
    await p.waitForFunction(start=>Math.abs(scrollY-start)<85,scroll)
    await p.context().close()

    const a=await open(true)
    await a.goto(base)
    await a.getByText('Lagring feilet',{exact:true}).waitFor()
    const focus=a.locator('.idea-focus')
    assert.match(await focus.innerText(),/Avventer valg/)
    assert.match(await focus.innerText(),/Vis alle \(5\)/)
    assert.equal(await focus.locator('a[href="#kontor?oppdrag=synthetic-4"]').count(),1)
    assert.deepEqual(await focus.locator('.idea-job strong').allTextContents(),['Lagring feilet','Avventer valg','Tester blikk'])
    assert.equal(await focus.locator('progress').getAttribute('value'),'40')
    await focus.getByText('AI-kø · 0',{exact:true}).waitFor()
    await a.waitForSelector('.header-sync[data-sync="synced"]')
    assert.equal(await focus.locator('.flow-status').innerText(),'')
    assert.doesNotMatch(await a.locator('main .syncbar').first().innerText(),/sist sjekket|synkronisert kl\./i)
    assert.equal(await a.locator('.rig-concept').evaluate(e=>e.offsetWidth),56)
    const states=await a.evaluate(async()=>{
      const {headerSyncState}=await import('./studio.mjs')
      const now=1000000,base={connected:true,online:true,state:'done',now,at:now-300000}
      return [headerSyncState(base),headerSyncState({...base,at:now-300001}),headerSyncState({...base,state:'busy'}),headerSyncState({...base,online:false}),headerSyncState({...base,state:'failed'}),headerSyncState({...base,pending:true}),headerSyncState({...base,connected:false}),headerSyncState({...base,at:0})]
    })
    assert.deepEqual(states,['synced','not-synced','syncing','not-synced','not-synced','not-synced','not-synced','not-synced'])
    await shot(a,'jobs')
    // Active work without a reported numerical milestone still gets a bar.
    const firstJob=files[0],agentPath='agents/'+firstJob.name
    firstJob.sha=git.seedFile(agentPath,Buffer.from(JSON.stringify({...read(agentPath),step:'Tester uten estimat'})))
    await goto(a,'mer')
    await a.waitForSelector('main[data-page="mer"]')
    await goto(a,'oversikt')
    await focus.locator('.idea-job.working progress:not([value])').waitFor()
    assert.equal(await focus.locator('.idea-job.waiting progress').count(),0)
    await shot(a,'jobs-indeterminate')
    await a.waitForFunction(async()=>(await import('./studio.mjs')).auto.state==='done')
    await goto(a,'bygg?modell=mill&niva=1')
    await body(a).locator('summary').first().click()
    await a.context().setOffline(true)
    await a.waitForSelector('.header-sync[data-sync="not-synced"]')
    const save=async(text,queueIt)=>{
      await compose(a).locator('textarea').fill(text)
      if(queueIt)await compose(a).locator('input[type=checkbox]').check()
      await compose(a).getByRole('button',{name:/^Lagre ·/}).click()
      await body(a).getByText(text,{exact:true}).first().waitFor()
    }
    await save('Bare et notat',false)
    await save('Møllen lager mel',true)
    await goto(a,'oversikt')
    await focus.getByText('AI-kø · –',{exact:true}).waitFor()
    assert.match(await focus.innerText(),/1 venter på deling/)
    assert.equal(queue().pending.length,0)
    report('offline')
    await shot(a,'offline')
    await a.context().setOffline(false)
    await a.evaluate(()=>window.dispatchEvent(new Event('online')))
    await until('shared queue',()=>queue().pending.length===1)
    const path=queue().pending[0].path,first=read(path)
    assert.equal(first.context,'bygg/mill')
    assert.equal(first.text,'Møllen lager mel')
    report('shared')
    await focus.getByText('AI-kø · 1',{exact:true}).waitFor()
    const other=await open(true)
    await other.goto(base+'#ideer?vis=ko')
    await other.getByText(first.text,{exact:true}).first().waitFor()
    assert.equal(await other.getByText('Bare et notat',{exact:true}).count(),0)
    await other.context().close()
    const receive=async(state,take)=>{
      git.seedFile(path,Buffer.from(JSON.stringify({...read(path),take,state,updated:new Date().toISOString(),topics:['gameplay/mechanics/resources']})))
      await a.evaluate(()=>window.dispatchEvent(new Event('online')))
      await until(state,()=>queue().pending.length===0)
      report(state)
    }
    await receive('question','Hvor lenge?')
    await focus.getByText('AI-svar · 1',{exact:true}).click()
    await btn(a,'Svar på spørsmål').waitFor()
    assert.equal(await btn(a,'Riktig forstått').count(),0)
    await shot(a,'question')
    await btn(a,'Svar på spørsmål').click()
    await a.locator('article textarea').fill('30 minutter')
    await btn(a,'Svar og be om ny tolkning').click()
    await until('answer submitted',()=>queue().pending.length===1)
    report('answer')
    assert.ok(JSON.stringify(read(path)).includes('30 minutter'))
    assert.ok(read(path).history.some(x=>x.take==='Hvor lenge?'))
    await receive('review','Mel etter 30 minutter.')
    await btn(a,'Korriger tolkning').click()
    await btn(a,'Lagre som notat').waitFor()
    await a.locator('article textarea').fill('30 sekunder')
    await btn(a,'Korriger og be om ny tolkning').click()
    await until('correction submitted',()=>queue().pending.length===1)
    report('correction')
    assert.ok(read(path).text.includes('30 sekunder'))
    assert.ok(read(path).history.some(x=>x.take==='Mel etter 30 minutter.'))
    await receive('review','Mel etter 30 sekunder.')
    await btn(a,'Riktig forstått').click()
    await until('confirmed',()=>queue().confirmed.includes(path))
    assert.equal(read(path).state,'confirmed')
    report('confirmed')
    await a.locator('.idea-receipt a[href^="#ideer?vis=bekreftet"]').click()
    await a.locator('a[href="#ideer?vis=bekreftet"][aria-current=page]').waitFor()
    await a.locator('article').getByText('Vis original',{exact:true}).click()
    await a.waitForFunction(()=>document.querySelector('details.ideas')?.open&&document.querySelector('.choices input:checked')?.value==='1')
    await body(a).getByText('Mel etter 30 sekunder.',{exact:true}).waitFor()
    await body(a).locator('article a[href="#ideer/gameplay/mechanics/resources"]').click()
    await a.getByText('Mel etter 30 sekunder.',{exact:true}).waitFor()
    await shot(a,'planning')
    assert.deepEqual(await a.evaluate(async()=>{const w=await (await import('./studio.mjs')).studio();return [...new Set(w.rows().map(x=>x.record.type))]}),['thought'])
    assert.deepEqual(errors,[])
  }finally{await Promise.all(contexts.map(c=>c.close().catch(()=>{})))}
}
;(async()=>{
  await mkdir('qa-results',{recursive:true})
  const browser=await engine.launch({executablePath:browserName==='chromium'?process.env.CHROMIUM_PATH||undefined:undefined})
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  try{
    for(const [width,height] of [[390,844],[320,568]])await run(browser,'http://127.0.0.1:'+server.address().port+'/docs/development-center/',width,height)
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

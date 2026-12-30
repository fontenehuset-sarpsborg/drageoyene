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
    if(await check())return
    await pause(100)
  }
  throw Error('Timed out: '+label)
}

// A separate, disconnected profile must be able to draft types without
// access to a dragon. An incorrect model must never unlock a preview.
async function classicAndTypes(p,base,shot){
  const home=async()=>{
    await p.locator('main a[href="#oversikt"]').first().click()
    await p.waitForSelector('main[data-page="oversikt"] .feature')
  }
  const capture=async name=>{
    assert.equal(await p.locator('main h1').count(),1)
    await shot(p,name)
  }
  // Start a press before the first catalogue reaches the tab counters.
  // A WebKit tap can be lost when the link is reparented mid-gesture.
  let release
  const gate=new Promise(done=>{release=done})
  const assets='**/production/data/assets.json*'
  await p.route(assets,async r=>{await gate;await r.continue()})
  await p.goto(base+'#oversikt')
  await p.waitForSelector('.feature')
  await p.evaluate(()=>localStorage.setItem('vindfarerne-save-1','untouched'))
  const more=p.locator('nav a[href="#mer"]')
  const holder=await more.evaluateHandle(a=>a.parentElement)
  const box=await more.boundingBox()
  await p.mouse.move(box.x+box.width/2,box.y+box.height/2)
  await p.mouse.down()
  release()
  await p.waitForFunction(async()=>(await import('./inbox.mjs')).entries().length>0)
  await p.mouse.up()
  assert.ok(await more.evaluate((a,old)=>a.parentElement===old,holder))
  await holder.dispose()
  await p.unroute(assets)
  await p.click('main a[href="#arkiv"]')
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
  const classic=p.locator('.classic-studio')
  const tab=id=>classic.locator('.classic-tabs a[href="#classic/'+id+'"]')
  const active=async id=>{
    await classic.locator('.classic-tabs a[href="#classic/'+id+'"][aria-current=page]').waitFor()
    await classic.locator('.classic-source a[href="#lagring"]').waitFor()
  }
  await p.click('nav a[href="#mer"]');await p.click('main a[href="#arkiv"]')
  await p.locator('main a[href="#classic/vekst"]').click()
  await active('vekst')
  assert.equal(await classic.locator('h1').innerText(),'Classic 2.14')
  assert.equal(await classic.locator('iframe').count(),0)
  const targets=await classic.locator('.classic-tabs a').evaluateAll(nodes=>nodes.map(a=>[a.offsetWidth,a.offsetHeight]))
  assert.equal(targets.length,7)
  assert.ok(targets.every(([w,h])=>w>=44&&h>=44))
  await capture('growth-local')
  await home()
  await p.click('nav a[href="#mer"]');await p.click('main a[href="#arkiv"]')
  await p.locator('main a[href="#classic"]').first().click()
  await active('deler')
  const file=classic.locator('input[type=file][accept=".glb"]')
  await capture('classic-local')
  await classic.locator('.classic-tabs a[href="#playground/classic-adult-base@8"]').click()
  const modelTabs=p.locator('.rig-play .classic-tabs')
  await modelTabs.locator('a[href="#playground/classic-adult-base@8"][aria-current=page]').waitFor()
  await capture('classic-model')
  await modelTabs.locator('a[href="#classic/vekst"]').click()
  await active('vekst')
  await classic.locator('.classic-tabs a[href="#playground/classic-adult-base@8"]').click()
  await modelTabs.locator('a[aria-current=page]').waitFor()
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
  // Element planning is isolated from the shortlist, the game and model approval.
  await p.click('nav a[href="#mer"]')
  await p.locator('main a[href="#elementer"]').first().click()
  const field=id=>p.locator('#ef-'+id)
  const pick=(id,v)=>field(id).selectOption(v)
  const checkSave=()=>p.locator('.ef-status').filter({hasText:'Lagret på denne enheten'}).waitFor()
  const edit=n=>p.locator('.ef-scale [data-level="'+n+'"]')
  await field('attack').waitFor()
  assert.equal(await field('attack').locator('option').count(),18)
  assert.equal(await edit(1).getAttribute('aria-pressed'),'true')
  await capture('element-start')
  await field('full').locator('summary').click()
  await field('full').locator('button').first().waitFor()
  assert.equal(await field('full').locator('button').count(),324)
  await field('full').evaluate(e=>e.scrollIntoView({block:'start'}))
  await capture('element-grid')
  await field('full').locator('button[aria-label^="Vann mot Ild,"]').click()
  assert.equal(await field('attack').inputValue(),'water')
  assert.equal(await field('defense').inputValue(),'fire')
  await edit(-1).click()
  await checkSave()
  await p.reload()
  await checkSave()
  await pick('attack','water')
  await pick('defense','fire')
  assert.equal(await edit(-1).getAttribute('aria-pressed'),'true')
  await field('swap').click()
  assert.equal(await edit(-1).getAttribute('aria-pressed'),'true')
  await field('swap').click()
  await p.locator('.ef-sharing > summary').click()
  const code=await field('copy-text').inputValue()
  assert.ok(code.includes('Vann → Ild'))
  await p.locator('.ef-sharing > summary').click()
  await edit(0).click()
  await field('undo').click()
  await checkSave()
  assert.equal(await edit(-1).getAttribute('aria-pressed'),'true')
  await p.locator('.ef-jump').click()
  await field('damage').waitFor()
  assert.equal(await field('damage').innerText(),'75 %')
  await pick('move','earth')
  assert.equal(await field('damage').innerText(),'140 %')
  await pick('move','ice')
  assert.equal(await field('damage').innerText(),'60 %')
  await capture('element-profiles')
  await pick('type','pair')
  await pick('sort','duel')
  await field('more').click()
  assert.equal(await p.locator('.ef-ranking button').count(),24)
  await p.locator('.ef-detail a[href^="#elementer/utseende"]').click()
  await p.locator('svg.look-drawing').waitFor()
  assert.equal(await p.locator('#look-title').innerText(),'Ild + Damp')
  await capture('element-sketch')
  await p.locator('#look-swap').click()
  assert.equal(await p.locator('#look-title').innerText(),'Damp + Ild')
  await p.locator('#look-shadow').check()
  await p.locator('.look-art.silhouette').waitFor()
  await p.locator('#look-second').selectOption('sand')
  assert.equal(await p.locator('.look-classic').isVisible(),false)
  await p.locator('#look-second').selectOption('fire')
  await p.locator('.look-classic').click()
  await active('elementer')
  await capture('element-local')
  await p.locator('.classic-top a').click()
  await checkSave()
  await p.locator('.ef-sharing > summary').click()
  await p.locator('.ef-sharing details').last().locator('summary').click()
  await field('reset').click()
  await p.locator('.ef-status').filter({hasText:'Startforslag'}).waitFor()
  await p.locator('.ef-sharing details').first().locator('summary').click()
  const paste=p.locator('.ef-sharing textarea:not([readonly])')
  await paste.fill('invalid')
  await field('import').click()
  assert.match(await p.locator('.ef-sharing').innerText(),/Ukjent eller ufullstendig/)
  await paste.fill(code)
  await field('import').click()
  await checkSave()
  assert.equal(await field('copy-text').inputValue(),code)
  // A competing save must not be overwritten; warn even after navigating away.
  await p.evaluate(async()=>{
    const {browserDriver}=await import('./workspace.mjs')
    const {baseline,save,load}=await import('./production/element-balance.mjs')
    const db=await browserDriver('dragon-isles-elements-v1')
    await save(db,await load(db),baseline)
  })
  await edit(0).click()
  await p.locator('.ef-tabs a[href="#elementer/profiler"]').click()
  await p.locator('.ef-warning').filter({hasText:'Ikke lagret'}).waitFor()
  await p.goto(base+'#typer')
  await p.waitForSelector('.type-card input[type=checkbox]:enabled')
  assert.deepEqual(await selected(),['fire','water'])
  await home()
  assert.equal(await p.evaluate(()=>localStorage.getItem('vindfarerne-save-1')),'untouched')
  assert.deepEqual(await p.evaluate(async hash=>{
    const ws=await (await import('./studio.mjs')).studio()
    const records=ws.rows().map(x=>x.record.type).filter(t=>['approval','decision','asset','version'].includes(t))
    return {records,cached:!!(await ws.file(hash))}
  },model.file.sha256),{records:[],cached:false})
  // Check the published shell at the full viewport width. Neither a 3D
  // renderer nor a private model is started by opening the empty document.
  await p.goto(base+'build/classic-growth.html')
  await p.locator('canvas#growth-view').waitFor({state:'attached'})
  assert.equal(await p.evaluate(()=>!globalThis.PACKED&&!window.openClassic),true)
  assert.equal(await p.locator('button[data-stage]').count(),3)
  await shot(p,'growth-shell')
  await p.context().close()
}
// A throwaway browser profile with synthetic metadata verifies the real
// iframe and its bridge. Run the real controls with a recording renderer.
// Neither a private model nor a GPU is required on CI.
async function growthController(){
  const {outputFiles}=await require('esbuild').build({
    entryPoints:['production/apps/playground/growth.ts'],bundle:true,write:false,format:'esm',target:'es2020',
    plugins:[{name:'record-frames',setup(build){
      build.onLoad({filter:/growthStage\.ts$/},()=>({contents:`
        export async function createGrowthStage(canvas) {
          document.body.dataset.received=globalThis.PACKED[0].glb
          return {durations:new Map([['walk',1.2]]),dispose(){},render(g,split,gap){
            canvas.dataset.frame=JSON.stringify({...g,split,gap})
          }}
        }`}))
    }}]
  })
  return outputFiles[0].text
}
async function growthLayout(p,base,shot){
  const ctx=p.context(),buffer=Buffer.from('Studio layout fixture')
  const sha=require('node:crypto').createHash('sha256').update(buffer).digest('hex')
  const source=require('../production/data/assets.json').assets.find(m=>m.id==='classic-adult-base'&&m.version===8)
  const model={...source,file:{...source.file,sha256:sha,bytes:buffer.length}}
  const reply=body=>r=>r.fulfill({contentType:'text/javascript',body})
  await ctx.route('**/production/data/assets.json',r=>r.fulfill({json:{version:1,assets:[model]}}))
  await ctx.route('**/build/classic-model.mjs',reply('export const model='+JSON.stringify({key:model.id+'@8',sha})))
  await ctx.route('**/build/classic-growth.mjs',reply(await growthController()))
  await p.goto(base+'#classic/vekst')
  await p.locator('.classic-source a[href="#lagring"]').waitFor()
  await p.locator('.classic-source input[type=file]').setInputFiles({name:'layout.glb',mimeType:'model/gltf-binary',buffer})
  const frame=p.locator('.classic-stage iframe[src$="/build/classic-growth.html"]')
  const expand=p.locator('.classic-top button')
  await expand.waitFor()
  const doc=frame.contentFrame()
  await doc.locator('#growth-view[data-frame]').waitFor()
  assert.equal(await doc.locator('body').getAttribute('data-received'),buffer.toString('base64'))
  await shot(p,'growth-frame')
  const before=await frame.boundingBox()
  await expand.click()
  assert.equal(await expand.getAttribute('aria-pressed'),'true')
  assert.equal(await p.locator('.classic-tabs').isVisible(),false)
  const after=await frame.boundingBox()
  assert.ok(after.height>before.height&&after.width>=before.width)
  assert.ok(await doc.locator('body').evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  const fits=await doc.locator('button[data-angle]').evaluateAll(btns=>btns.length===4&&btns.every(btn=>{
    const b=btn.getBoundingClientRect()
    return b.height>=44&&b.width>=44&&b.bottom<=innerHeight&&b.top>=0
  }))
  assert.ok(fits,'All four camera angles should fit in the expanded view')
  await shot(p,'growth-full')
  const render=()=>doc.locator('#growth-view').evaluate(node=>JSON.parse(node.dataset.frame))
  const shown=await render()
  assert(shown.split>=87&&shown.gap>=44&&shown.selected==='baby')
  await doc.locator('[data-stage=young]').click()
  await doc.locator('#motion').selectOption('walk')
  await doc.locator('#time').evaluate(el=>{el.value='300';el.dispatchEvent(new Event('input'))})
  await doc.locator('#look').selectOption('fire-steam')
  await doc.locator('#sizing').click()
  await doc.locator('#face').click()
  await doc.locator('#shadow').click()
  await until('growth controls',async()=>{
    const view=await render()
    return view.solid&&view.head&&view.equal&&view.selected==='young'&&view.look==='fire-steam'&&view.motion==='walk'&&Math.abs(view.time-.6)<.001
  })
  assert.equal(await doc.locator('#play').textContent(),'Spill')
  assert(await doc.locator('#sizing').isDisabled())
  await doc.locator('#face').click()
  await doc.locator('[data-stage=adult]').click()
  await until('adult comparison',async()=>{const view=await render();return view.selected==='adult'&&!view.head&&view.equal&&Math.abs(view.time-.6)<.001})
  await expand.click()
  assert.equal(await expand.getAttribute('aria-pressed'),'false')
  assert.ok(await p.locator('.classic-tabs').isVisible())
  await ctx.close()
}
// A second reply can arrive between pressing a counter and releasing it.
async function replyCounter(p,base){
  await p.addInitScript(()=>localStorage.setItem('di-inbox-files-v1','[]'))
  await p.goto(base+'#oversikt')
  await p.waitForSelector('.feature')
  const reply=n=>p.evaluate(async n=>{
    const ws=await (await import('./studio.mjs')).studio()
    await ws.save('thought',{id:'thought-press-'+n,text:'Prøve',take:'Svar '+n,context:'oversikt',state:'review'})
  },n)
  const counter=p.locator('nav a[href="#vurdering"] + .tab-count')
  await reply(1)
  await counter.filter({hasText:'1'}).waitFor()
  assert.equal(await p.locator('nav .tab-count').count(),1,'one question, one tab')
  const target=await counter.evaluateHandle(b=>b.firstChild)
  const {x,y,width,height}=await counter.boundingBox()
  await p.mouse.move(x+width/2,y+height/2)
  await p.mouse.down()
  try{
    await reply(2)
    await counter.filter({hasText:'2'}).waitFor()
  }finally{await p.mouse.up()}
  await p.waitForURL(/#nytt\?venter$/)
  assert.ok(await counter.evaluate((b,t)=>b.firstChild===t,target))
  await target.dispose()
  await p.waitForFunction(()=>document.querySelectorAll('main [data-event]').length===2)
  await p.close()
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
    if(width===320)await replyCounter(await open(false),base)
    await classicAndTypes(await open(false),base,shot)
    await growthLayout(await open(false),base,shot)
    const p=await open(false)
    await p.goto(base)
    await p.waitForSelector('.feature')
    await shot(p,'home')
    await p.click('.processes summary')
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
    await a.click('.processes summary')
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
    assert.equal(await a.locator('main .syncbar').count(),0)
    // The catalogue may replace the snapshot while the sync indicator updates.
    // Read the current frame and measure it in the same browser task.
    await a.waitForFunction(()=>{
      const width=document.querySelector('.feature .ap-sketch')?.offsetWidth
      return width>=90&&width<=210
    })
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
    await goto(a,'oversikt');await a.click('.processes summary')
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
    await goto(a,'oversikt');await a.click('.processes summary')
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

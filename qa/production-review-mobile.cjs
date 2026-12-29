// All interactions are local to a new browser profile. Only the project's public
// sample is used. No token, live workspace, owner verdict or private file is needed.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
const {mkdir,readFile}=require('node:fs/promises')
const {server,quiet}=require('./portal-stage.cjs')

// Reuse public animation data for routing tests. Private meshes stay private.
const additions=['bite-heavy','takeoff','hover','flight','glide','landing']
function example(bytes,revision){
  const end=20+bytes.readUInt32LE(12)
  const info=JSON.parse(bytes.subarray(20,end))
  info.asset.generator='Visual review test '+revision
  for(const clip of info.animations)clip.name=({Flight:'flap',Strike:'bite'})[clip.name]||clip.name.toLowerCase()
  if(revision===2)for(const name of additions)info.animations.push({...info.animations.find(c=>c.name==='bite'),name})
  info.materials[0].pbrMetallicRoughness.baseColorFactor=revision===1?[1,.8,.6,1]:[.8,.95,1,1]
  const raw=Buffer.from(JSON.stringify(info))
  const data=Buffer.concat([raw,Buffer.alloc((4-raw.length%4)%4,32)])
  const out=Buffer.concat([bytes.subarray(0,20),data,bytes.subarray(end)])
  out.writeUInt32LE(data.length,12);out.writeUInt32LE(out.length,8)
  return out
}
const file=buffer=>({name:'sample.glb',mimeType:'model/gltf-binary',buffer})
const meta=(b,n)=>({id:'strider-adult-base',architecture:'strider',stage:'adult',variant:'base',version:n,status:'draft',
  clips:['idle','walk','flap','bite'].map(name=>({name})),file:{sha256:createHash('sha256').update(b).digest('hex'),bytes:b.length}})
;(async()=>{
  await mkdir('qa-results',{recursive:true})
  const source=await readFile('docs/lab/ember/Embertail.glb')
  const a=example(source,1),b=example(source,2)
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  let p
  try{
    const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true})
    await quiet(context)
    p=await context.newPage()
    p.setDefaultTimeout(30000)
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
    const base='http://127.0.0.1:'+server.address().port+'/docs/development-center/'
    const shot=name=>p.screenshot({path:'qa-results/review-'+name+'.png',fullPage:true})
    const noScroll=async()=>assert.deepEqual(await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth,document.querySelectorAll('main h1').length]),[false,1])
    const go=async hash=>p.evaluate(x=>{location.hash=x},hash)
    const hit=name=>p.getByRole('button',{name,exact:true}).click()
    await p.goto(base)
    await p.waitForSelector('.rig-hero')
    await p.evaluate(()=>localStorage.setItem('vindfarerne-save-1','untouched'))
    for(const [width,height] of [[320,568],[1280,800],[390,844]]){
      await p.setViewportSize({width,height});await noScroll();await shot('home-'+width)
    }
    // Creator can be reached before connecting a private workspace. Invalid files stay outside it.
    await p.click('nav a[href="#factory"]')
    // Both Wyvern tiles must stay in the document that holds the session.
    // A fresh profile can return or retry without fetching any private model.
    const opened=await p.evaluate(()=>performance.timeOrigin)
    for(const route of ['#wyvern','#wyvern/horn']){
      await p.click('.rig-hub a[href="'+route+'"]')
      const host=p.frameLocator('dialog[open] iframe')
      await host.locator('#actions').waitFor()
      assert.equal(new URL(p.url()).hash,route)
      assert.equal(await p.evaluate(()=>performance.timeOrigin),opened)
      assert.equal(await host.locator('iframe').count(),0)
      await noScroll()
      await host.locator('#retry').click()
      await host.locator('main a[href="../#factory"]').click()
      await p.waitForSelector('.rig-hub a[href="#creator"]')
      assert.equal(await p.locator('dialog iframe').count(),0)
      assert.equal(await p.evaluate(()=>performance.timeOrigin),opened)
    }
    await p.click('.rig-hub a[href="#creator"]')
    await p.waitForSelector('.creator-page .filebutton')
    await p.setViewportSize({width:320,height:568});await noScroll()
    await p.locator('.creator-page input').setInputFiles({name:'Dragon-Creator-Studio.zip',mimeType:'application/zip',buffer:Buffer.from('wrong')})
    await p.getByText(/Pakken stemmer ikke/).waitFor()
    assert.equal(await p.locator('.creator-page iframe').count(),0)
    await p.click('.creator-page .classic-top a')
    await p.waitForSelector('.rig-hub a[href="#creator"]')
    assert.equal(new URL(p.url()).hash,'#factory')
    await p.setViewportSize({width:390,height:844})
    // Old routes stay usable after the menu is consolidated. No new origin or game save.
    await go('mer')
    await p.waitForSelector('main[data-page="mer"]')
    await noScroll()
    const link=id=>p.locator('main a[href="#'+id+'"]')
    const archived=['ressurser','prosjekt','veikart','agenter','verktoy','ko','notater']
    for(const id of archived)assert.equal(await link(id).count(),0,id+' belongs in the archive')
    await link('creator').click()
    await p.waitForSelector('.creator-page .filebutton')
    await go('mer')
    await link('arkiv').click()
    await p.waitForSelector('.formmap')
    await noScroll()
    for(const id of [...archived,'functions','lab/combat/play/quick'])assert.equal(await link(id).count(),1,id)
    assert.equal(await p.evaluate(()=>performance.timeOrigin),opened)
    assert.equal(await p.evaluate(()=>localStorage.getItem('vindfarerne-save-1')),'untouched')
    const older=meta(a,1),latest=meta(b,2)
    latest.clips.push(...additions.map(name=>({name})))
    latest.expressions=[{label:'Fokus',clip:'bite',at:.31},{label:'Ekstra',clip:'bite-heavy',at:.18}]
    const checks={author:'Byggeren',reviewer:'Kontrolløren',technical:true,evidence:'Kontroll av vingeslaget fra begge sider.'}
    older.review={...checks,status:'parked',key:older.id+'@1',sha256:older.file.sha256,attempts:3,visual:false,reason:'Åpning ved vingen.'}
    latest.review={...checks,status:'approved',key:latest.id+'@2',sha256:latest.file.sha256,attempts:2,visual:true,reason:'Sømmen holder ved fullt utslag.'}
    await p.route('**/production/data/assets.json',r=>r.fulfill({json:{version:1,assets:[older,latest]}}))
    await p.route('**/production/NOW.md',r=>r.fulfill({body:'## Neste oppgave\n**Se Strider**\n<!-- review strider-adult-base flap 50 -->'}))
    await go('oversikt')
    await p.locator('.rig-row').getByText('Venter på deg',{exact:true}).waitFor()
    await p.locator('.rig-stats a[href*="ownerwait"]').click()
    await p.getByText(latest.review.reason).waitFor()
    await p.locator('.rig-row').click()
    const choose=(n,buffer)=>p.locator('.rig-source input').nth(n).setInputFiles(file(buffer))
    await choose(0,a)
    await p.getByText(/Filen stemmer ikke/).waitFor()
    assert.equal(await p.getByRole('button',{name:'Godkjenn'}).count(),0)
    await choose(0,b)
    await p.locator('.rig-answer').getByText('AI-godkjent').waitFor()
    await p.getByRole('link',{name:'Sammenlign med v1'}).click()
    await p.locator('.rig-source').nth(1).locator('input').setInputFiles(file(a))
    await p.locator('.rig-answer').getByText('AI-godkjent').waitFor()
    await p.waitForFunction(()=>document.querySelector('.rig-percent')?.textContent==='50 %')
    assert.equal(await p.locator('.panes span').count(),2)
    await noScroll();await shot('compare')
    await hit('Fokus')
    await p.waitForFunction(()=>document.querySelector('.rig-percent')?.textContent==='31 %')
    assert.equal(await p.locator('.rig-controls input[value="bite"]').isChecked(),true)
    assert.equal(await p.getByRole('button',{name:'Ekstra',exact:true}).count(),0)
    await hit('Til funnet')
    const active=name=>p.waitForFunction(n=>document.querySelector('.rig-controls input[value="'+n+'"]')?.checked,name)
    await p.setViewportSize({width:320,height:568})
    await noScroll()
    const sizes=await p.locator('.rig-flight button').evaluateAll(nodes=>nodes.map(b=>[b.offsetWidth,b.offsetHeight]))
    assert.equal(sizes.length,4)
    assert.ok(sizes.every(([width,height])=>width>=44&&height>=44))
    await p.setViewportSize({width:390,height:844})
    await hit('Ta av')
    await active('takeoff')
    await active('hover')
    await p.getByText(/v1 mangler denne bevegelsen/).waitFor()
    await hit('Fly')
    await active('flight')
    await hit('Gli')
    await active('glide')
    await hit('Land')
    await active('landing')
    await active('idle')
    await noScroll()
    await hit('Til funnet')
    // A new attack must be reachable beside an older model with only a normal bite.
    await p.locator('.rig-controls input[value="bite-heavy"]').check()
    await p.getByText(/v1 mangler denne bevegelsen/).waitFor()
    await noScroll()
    await hit('Til funnet')
    await p.waitForFunction(()=>document.querySelector('.rig-percent')?.textContent==='50 %')
    assert.equal(await p.getByText(/mangler denne bevegelsen/).isVisible(),false)
    assert.equal(await p.getByRole('button',{name:'Godkjenn'}).count(),0)
    await p.getByText('Overstyr vurderingen').click()
    await hit('Be om endringer')
    await p.locator('dialog textarea').fill('Sjekk vingen mot nakken når den er nede.')
    await p.locator('dialog button[type=submit]').click()
    await p.getByText('Ta opp igjen',{exact:true}).waitFor()
    // The phone's Back gesture closes the sheet. Its history.back() must
    // complete before a reload, even if the new verdict is already visible.
    await p.waitForFunction(()=>!document.querySelector('dialog.sheetbox')&&!history.state?.sheet)
    const comparison=p.url()
    await p.reload()
    assert.equal(p.url(),comparison)
    await p.getByText('Ta opp igjen',{exact:true}).waitFor()
    assert.equal(await p.getByText('AI-godkjent').count(),0)
    await go('vurdering?vis=changes')
    await p.locator('.rig-comment').filter({hasText:/Sjekk vingen/}).waitFor()
    await p.locator('.rig-row').first().click()
    await hit('Ta opp igjen');await hit('Godkjenn')
    await p.locator('.rig-answer .tag.actual').waitFor()
    await go('vurdering?vis=approved')
    await p.waitForSelector('.rig-row')
    assert.match(await p.locator('.rig-row').innerText(),/v2/)
    await go('playground/strider-adult-base@1')
    await p.getByText('Parkert etter tre forsøk').waitFor()
    await p.getByText(older.review.reason).waitFor()
    await hit('Spill av')
    await p.waitForFunction(()=>document.querySelector('.player button')?.textContent==='Pause')
    await hit('Pause')
    await p.setViewportSize({width:320,height:568});await noScroll()
    await p.getByText('Overstyr vurderingen').click()
    await hit('Godkjenn')
    await p.locator('.rig-answer .tag.actual').waitFor()
    assert.equal(await p.getByText('Parkert etter tre forsøk').count(),0)
    // The reference can be the only flyer. Its clips must still form a route.
    await go('playground/strider-adult-base@1?mot=strider-adult-base@2')
    await hit('Ta av')
    await active('hover')
    await p.getByText(/v1 mangler denne bevegelsen/).waitFor()
    await hit('Land')
    await active('idle')
    assert.equal(await p.getByText(/mangler denne bevegelsen/).isVisible(),false)
    await noScroll()
    // Two incomplete sets must not jointly qualify for automatic flight.
    const partial=await p.evaluate(async()=>{
      const {openVersion,viewer}=await import('./pipeline/intake.mjs')
      const {studio}=await import('./studio.mjs')
      const ws=await studio(),v=ws.all('version').find(x=>x.productionKey==='strider-adult-base@2')
      const pane=async missing=>{
        const source=await openVersion(ws,v)
        source.clips=source.clips.filter(c=>c.name!==missing)
        return {name:missing,source}
      }
      const box=viewer(),wrong=box.show([await pane('takeoff'),await pane('landing')],{syncPhase:true})
      return {wrong,available:box.clips(),flight:!!box.flight()}
    })
    assert.deepEqual(partial.wrong,[])
    assert.ok(['idle','takeoff','hover','landing'].every(n=>partial.available.includes(n)))
    assert.equal(partial.flight,false)
    // The public sample has no measured tail socket, regardless of its clips.
    assert.equal(await p.locator('.rig-tail').count(),0)
    // Exercise the real controls with a local test double for the model viewer.
    // The right-hand file alone supports the effect. No private model required.
    await p.evaluate(async()=>{
      const {tailControls}=await import('./production/playground.mjs')
      const box={hasTail:()=>true,tailPanels:()=>[false,true],current:{textures:true},tailView:false,
        tailDefaults:{size:1,motion:.75,intensity:.8,particles:.65},
        view(name){this.tailView=name==='tail'},tailEvent(name){ui.el.dataset.event=name},
        tail(change){ui.el.dataset.change=JSON.stringify(change)}}
      const ui=tailControls(box,[{label:'Venstre',version:1},{label:'Høyre',version:2}],fn=>fn,()=>box.view('threequarter'))
      document.querySelector('.rig-controls').prepend(ui.el)
    })
    const tails=p.locator('.rig-tail'),event=name=>tails.getByRole('button',{name,exact:true})
    await tails.getByText('Kun Høyre · v2 har halekontroller.').waitFor()
    await event('Hale').click()
    await event('Hel figur').click()
    await event('Slukk').click()
    assert.equal(await tails.getAttribute('data-event'),'defeat')
    await event('Tenn').click()
    assert.equal(await tails.getAttribute('data-event'),'revive')
    await event('Tilpass').click()
    const sliders=tails.getByRole('slider')
    assert.equal(await sliders.count(),4)
    await sliders.first().press('ArrowRight')
    assert.deepEqual(JSON.parse(await tails.getAttribute('data-change')),{size:1.05})
    await noScroll()
    const touch=await tails.locator('button,input,select').evaluateAll(nodes=>nodes.every(n=>n.offsetWidth>=44&&n.offsetHeight>=44))
    assert.ok(touch)
    await shot('tail-controls-320')
    await p.setViewportSize({width:390,height:844})
    await noScroll()
    await shot('tail-controls-390')
    for(const style of ['bare','original','fire']){
      await tails.getByRole('combobox').selectOption(style)
      assert.deepEqual(JSON.parse(await tails.getAttribute('data-change')),{style})
      assert.equal(await event('Slukk').isDisabled(),style!=='fire')
      assert.equal(await sliders.count(),style==='fire'?4:0)
    }
    await event('Lukk').click()
    assert.equal(await sliders.count(),0)
    assert.equal(await p.evaluate(()=>localStorage.getItem('vindfarerne-save-1')),'untouched')
    assert.deepEqual(errors,[])
    console.log('PASS dashboard, archive, file identity, paired clips, private feedback, reload, approval isolation, frozen save')
  }catch(e){
    if(p){console.error((await p.locator('main').innerText()).slice(0,900));await p.screenshot({path:'qa-results/review-failure.png',fullPage:true})}
    throw e
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

// Exact version in the browser; only mock GitHub key and synthetic repo.
const playwright=require('playwright')
const assert=require('node:assert/strict')
const {mkdir}=require('node:fs/promises')
const {server,hub,quiet}=require('./portal-stage.cjs')
;(async()=>{
  await mkdir('qa-results',{recursive:true})
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const url='http://127.0.0.1:'+server.address().port+'/docs/development-center/'
  const kind=process.env.QA_BROWSER||'chromium'
  const browser=await playwright[kind].launch({executablePath:kind==='chromium'?process.env.CHROMIUM_PATH||undefined:undefined,args:kind==='chromium'?['--enable-unsafe-swiftshader','--use-angle=swiftshader']:[]})
  const git=hub()
  const open=async(opts={})=>{
    const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,...opts})
    await ctx.route('https://api.github.com/**',git.serve);await quiet(ctx)
    const p=await ctx.newPage();p.setDefaultTimeout(30000);return {ctx,p}
  }
  try{
    const shell=await open()
    await shell.p.goto(url);await shell.p.waitForSelector('.feature')
    assert.equal(await shell.p.title(),'Dragon Isles Dev Studio')
    await shell.p.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.active)
    const scopes=await shell.p.evaluate(async()=>(await navigator.serviceWorker.getRegistrations()).map(r=>r.scope))
    assert.deepEqual(scopes,[url]);await shell.p.screenshot({path:'qa-results/dev-studio-home.png'})
    await shell.ctx.close()
    // Playwright's WebKit request mocks do not intercept service-worker-controlled pages.
    // Test the real worker above, then private API fixtures with service workers blocked.
    const {ctx,p}=await open({serviceWorkers:'block'})
    await p.clock.install()
    await p.goto(url+'#lagring')
    await p.getByText('Del med Claude, ChatGPT og andre enheter').click()
    await p.getByLabel('Navn på mappen').fill('test/refs')
    await p.getByLabel('Nøkkel',{exact:true}).fill('test-key-only-fake')
    await p.getByRole('button',{name:'Koble til',exact:true}).click()
    await p.getByText('Automatisk på denne enheten uten Face ID').click()
    await p.getByRole('button',{name:'Husk uten Face ID'}).click()
    await p.getByText('Husket uten Face ID. Oppdateres automatisk når appen er åpen.').waitFor()
    const record=await p.evaluate(async()=>{
      const r=indexedDB.open('dragon-isles-dev-studio-connection')
      const db=await new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})
      const got=db.transaction('connection').objectStore('connection').get('trusted')
      const c=await new Promise(ok=>{got.onsuccess=()=>ok(got.result)});db.close()
      return {extractable:c.seal.extractable,plain:JSON.stringify(c).includes('test-key-only-fake'),data:c.data.byteLength,copies:JSON.stringify([{...localStorage},{...sessionStorage}]).includes('test-key-only-fake')}
    })
    assert.equal(record.extractable,false);assert.equal(record.plain,false);assert.equal(record.copies,false);assert.ok(record.data>0)
    await p.reload();await p.getByText(/Husket uten Face ID\./).first().waitFor()
    assert.equal(await p.getByRole('button',{name:'Lås opp og synkroniser'}).count(),0)
    // Upload a synthetic feedback record from a different client.
    await p.waitForFunction(async()=>{const s=await import('./studio.mjs');return s.auto.state==='done'})
    const other=await open({serviceWorkers:'block'})
    await other.p.goto(url+'#lagring')
    await other.p.getByText('Del med Claude, ChatGPT og andre enheter').click()
    await other.p.getByLabel('Navn på mappen').fill('test/refs');await other.p.getByLabel('Nøkkel',{exact:true}).fill('test-key-only-fake')
    await other.p.getByRole('button',{name:'Koble til',exact:true}).click()
    // The connect click starts an asynchronous GitHub inspection. Wait for its completion.
    await other.p.waitForFunction(async()=>{const s=await import('./studio.mjs');return s.connection()?.repo==='test/refs'})
    await other.p.evaluate(async()=>{const s=await import('./studio.mjs'),w=await s.studio();await w.save('feedback',{id:'feedback-live-test',lab:'assets',version:'version-live-test',kind:'Erfaring',text:'Automatisk hentet',state:'Åpen'});await s.syncNow(w)})
    await p.bringToFront();await p.clock.fastForward(46000)
    await p.waitForFunction(async()=>{const s=await import('./studio.mjs'),w=await s.studio();return !!w.get('feedback-live-test')})
    await other.ctx.close()
    console.log('PASS persistent key, no Face ID, automatic private pull')
    await p.getByRole('button',{name:'Koble fra'}).click();await p.getByText('Koblingen er fjernet fra denne enheten.').waitFor()
    await p.reload();await p.getByText('Del med Claude, ChatGPT og andre enheter').waitFor()
    assert.equal(await p.getByRole('button',{name:'Synkroniser nå'}).count(),0)
    await ctx.close()
    // Public catalogue and update release do not require a private connection.
    const pub=await open({serviceWorkers:'block'});let next=false
    const {p:q}=pub
    await q.clock.install()
    await q.route('**/production/NOW.md',r=>r.fulfill({body:'## Neste oppgave\n**'+(next?'Ny modelloppgave':'Første oppgave')+'**\n'}))
    let updates=0
    await q.route('**/production/data/assets.json',async r=>{
      const data=await (await r.fetch()).json()
      if(next){
        const last=data.assets.filter(x=>x.id==='classic-adult-base').sort((a,b)=>b.version-a.version)[0]
        data.assets.push({...last,version:last.version+1,review:undefined})
        updates++
      }
      await r.fulfill({json:data})
    })
    await q.goto(url);await q.locator('.feature .ap-sketch').waitFor()
    await q.evaluate(async()=>{const s=await import("./studio.mjs");await s.warmModels(await s.studio())})
    const title=await q.locator('.feature h1').innerText()
    next=true;await q.clock.fastForward(46000)
    await q.locator('.studio-overview .ap-summary a[href="#nytt?nye"]').waitFor()
    assert.equal(await q.locator('.ap-unit,.ap-grid').count(),0)
    assert.ok(updates>0);assert.equal(await q.locator('.feature h1').innerText(),title)
    assert.doesNotMatch(title,/oppgave/)
    console.log('PASS public live catalogue')
    await q.setViewportSize({width:320,height:568})
    assert.equal(await q.locator('nav .tab-count').count(),0,'unread alone never requests an answer')
    const tab=q.locator('nav a[href="#pipeline"]')
    assert.ok(await tab.evaluate(a=>{
      const r=a.getBoundingClientRect()
      return a.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
    }))
    await tab.click()
    await q.getByRole('heading',{name:'Asset Pipeline'}).waitFor()
    await q.locator('.ap-unit[data-arch=classic] a[href*="v=9"]').first().waitFor()
    await q.route('**/release.json',r=>r.fulfill({json:{release:'aaaaaaaaaaaaaaaa'}}))
    await q.clock.fastForward(61000);await q.getByText('Ny utgave av Dev Studio er klar.').waitFor()
    assert.match(q.url(),/#pipeline$/);assert.equal(await q.title(),'Dragon Isles Dev Studio')
    // A pending shell update must not erase a temporary connection when
    // returning from Wyvern. Use the empty private fixture, never a model.
    await q.evaluate(()=>{location.hash='lagring'})
    await q.getByText('Del med Claude, ChatGPT og andre enheter').click()
    await q.getByLabel('Navn på mappen').fill('test/refs')
    await q.getByLabel('Nøkkel',{exact:true}).fill('test-key-only-fake')
    await q.getByRole('button',{name:'Koble til',exact:true}).click()
    await q.locator('#nokkel').waitFor({state:'detached'})
    const opened=await q.evaluate(()=>performance.timeOrigin)
    await q.evaluate(()=>{location.hash='wyvern'})
    const trial=q.frameLocator('dialog[open] iframe')
    await trial.getByText(/Fant ikke prøven/).waitFor()
    await trial.locator('main a[href="../#factory"]').click()
    await q.waitForSelector('.rig-hub a[href="#wyvern"]')
    assert.equal(await q.evaluate(()=>performance.timeOrigin),opened)
    assert.equal(await q.evaluate(async()=>!!(await import('./studio.mjs')).connection()),true)
    assert.equal(await q.locator('.studio-update').count(),1)
    console.log('PASS Wyvern returns to the same temporary session with an update pending')
    await pub.ctx.close()
    console.log('PASS app identity, scoped freshness worker, trusted device, reload, automatic private pull, disconnect, public catalogue and update deferral')
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

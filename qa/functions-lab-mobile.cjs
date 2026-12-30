// Plays and uses the Functions Lab the way the owner would. Writes screens to
// qa-results. GitHub is replaced by a small private repo in memory.
const assert=require('node:assert/strict')
const {mkdir}=require('node:fs/promises')
const path=require('node:path')
// Mocked API tests bypass service workers; the real scoped worker is tested in dev-studio-live-mobile.
const playwright=require('playwright')
const {root,server,hub,quiet}=require('./portal-stage.cjs')
const out=path.join(root,'qa-results')
;(async()=>{
  await mkdir(out,{recursive:true});await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const origin='http://127.0.0.1:'+server.address().port,url=origin+'/docs/development-center/'
  const browser=await playwright[process.env.QA_BROWSER||'chromium'].launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:process.env.QA_BROWSER?[]:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  const errors=[];let last
  async function open(width,height,git){
    const context=await browser.newContext({serviceWorkers:'block',viewport:{width,height},hasTouch:width<900,acceptDownloads:true}),page=await context.newPage()
    if(git)await context.route('https://api.github.com/**',git.serve)
    await quiet(context)
    // WebKit sometimes omits the resource name from the error text.
    page.on('console',m=>{if(m.type()==='error')console.error('Resource',m.location().url,'at',page.url(),m.text())})
    page.on('requestfailed',r=>console.warn('Request failed',r.url(),r.failure()?.errorText,'at',page.url()))
    last=page;page.setDefaultTimeout(process.env.CI?90000:30000);page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>m.type()==='error'&&!/api\.github\.com|status of 409/.test(m.text())&&errors.push(m.text()));page.on('response',r=>r.status()>=400&&r.url().startsWith(origin)&&errors.push(r.status()+' '+r.url()))
    return {context,page}
  }
  const png=(page,n)=>page.evaluate(n=>{const c=document.createElement('canvas');c.width=300;c.height=500;const g=c.getContext('2d');g.fillStyle='hsl('+n*18+' 60% 50%)';g.fillRect(0,0,300,500);g.fillStyle='#fff';g.font='90px serif';g.fillText(n,80,260);return c.toDataURL('image/png').split(',')[1]},n).then(b=>Buffer.from(b,'base64'))
  // Play a real fight through the arena's own controls until somebody wins.
  async function win(page,limit=60){
    const f=page.frameLocator('.fight iframe')
    await f.locator('body[data-ready=true]').waitFor({timeout:60000})
    for(let i=0;i<limit;i++){
      await f.locator('body[data-phase=ready],body[data-phase=ended]').waitFor({timeout:30000})
      if(await f.locator('body[data-phase=ended]').count())return i
      await f.locator('#commit').click()
      await page.waitForTimeout(60)
    }
    throw Error('No winner after '+limit+' turns')
  }
  try{
    for(const [width,height] of [[320,568],[568,320],[390,844],[1280,800]]){
      const git=hub(),{context,page}=await open(width,height,git),size=width+'x'+height
      await page.goto(url);await page.waitForSelector('.feature')
      assert.equal(await page.locator('.archive-fight').count(),0)
      await page.click('nav a[href="#mer"]');await page.click('main a[href="#arkiv"]')
      await page.evaluate(()=>{localStorage.setItem('windfarers-arena-v1','spillerens');localStorage.setItem('windfarers-bloodline-v2','spillerens')})
      // Quick Fight remains runnable in the archive.
      await page.click('.archive-fight');await page.frameLocator('.fight iframe').locator('body[data-ready=true]').waitFor({timeout:60000})
      assert.match(await page.locator('.fightbar strong').innerText(),/Existing Combat/)
      const box=await page.locator('.fight iframe').boundingBox();assert.ok(box.height>height*.8&&box.width>=Math.min(width,1200)-1,JSON.stringify(box))
      await page.waitForTimeout(700);await page.screenshot({path:path.join(out,'lab-'+size+'-fight.png')})
      await page.getByRole('button',{name:'Prøv B'}).click();assert.match(await page.locator('.fightbar strong').innerText(),/Experimental/)
      await page.frameLocator('.fight iframe').locator('body[data-ready=true]').waitFor({timeout:60000})
      await page.goBack();assert.equal(await page.locator('.fight').count(),0);assert.match(page.url(),/#lab\/combat\/play$/)
      if(width===390){
        // A quick setup: strong team, high speed. Finish it and leave feedback.
        await page.evaluate(async()=>{const C=await import('./combat/config.mjs');const c=C.shippedConfig();c.foeHp=20;c.team.forEach(s=>s.attack=300);localStorage.setItem('dragon-isles-lab-combat',JSON.stringify({config:c,design:{...C.shippedDesign(),speed:'2',motion:'low'}}))})
        await page.reload();await page.getByRole('button',{name:'Spill egen kamp'}).click()
        await win(page);await page.locator('.fightafter').waitFor();assert.match(await page.locator('.fightafter').innerText(),/Vant etter \d+ runde/)
        await page.getByRole('button',{name:'Gi tilbakemelding'}).click();await page.getByRole('radio',{name:'4',exact:true}).check();await page.locator('.sheetbox textarea').fill('Rask og tydelig');await page.getByRole('button',{name:'Lagre tilbakemelding'}).click()
        await page.waitForSelector('.sheetbox',{state:'detached'});await page.getByRole('button',{name:'Avslutt'}).click()
        await page.click('.tabs a[href$=feedback]');await page.getByText('Rask og tydelig').waitFor()
      }
      // Configuration: swap a dragon, change a rule, keep it after a reload.
      await page.goto(url+'#lab/combat/configuration');await page.reload();await page.waitForSelector('.slotbutton')
      await page.getByRole('button',{name:'Nullstill'}).click()
      await page.locator('.slotbutton').first().click();await page.locator('.sheetbox .pickgrid button').filter({hasText:'Umbracrown'}).click()
      await page.getByText('Kampregler').click();await page.getByRole('slider',{name:'Kritisk treff'}).evaluate(e=>{e.value=2;e.dispatchEvent(new Event('input'))})
      assert.match(await page.locator('.labbody>.fine').first().innerText(),/^2 innstillinger/);await page.reload();await page.waitForSelector('.slotbutton')
      assert.match(await page.locator('.slotbutton').first().innerText(),/Umbracrown/)
      await page.getByText('Drager og evner').click();await page.getByRole('slider',{name:'Angrep'}).last().waitFor()
      await page.locator('.dock').getByRole('button',{name:'Lagre versjon'}).click();await page.locator('.sheetbox input').first().fill('Mørk start');await page.getByRole('button',{name:'Lagre versjonen'}).click()
      await page.click('.tabs a[href$=versions]');await page.getByText('D · Mørk start').first().waitFor()
      // Compare two versions, with real automatic fights.
      await page.getByRole('button',{name:'Mål begge versjonene'}).click();await page.getByText('Seire med dette laget').waitFor({timeout:60000})
      // Design: only the look changes.
      await page.click('.tabs a[href$=design]');await page.frameLocator('.phone iframe').locator('body[data-ready=true]').waitFor({timeout:60000})
      await page.getByRole('radio',{name:'Pergament'}).evaluate((e,tall)=>e.scrollIntoView({block:tall?'start':'center'}),height>500);await page.getByRole('radio',{name:'Pergament'}).evaluate(e=>e.click());await page.frameLocator('.phone iframe').locator('body[data-lab-skin=parchment][data-ready=true]').waitFor({timeout:60000})
      // Twenty screenshots, tagged in one go, then one of them differently.
      await page.click('.tabs a[href$=inspiration]');await page.waitForSelector('#nyefiler',{state:'attached'})
      const files=[];for(let i=1;i<=20;i++)files.push({name:'Skjerm '+i+'.png',mimeType:'image/png',buffer:await png(page,i)})
      await page.setInputFiles('#nyefiler',[...files,{name:'nei.exe',mimeType:'x/y',buffer:Buffer.from('x')}]);await page.locator('.sheetbox').getByText('Merk 20 referanser').waitFor()
      await page.getByRole('checkbox',{name:'Visuell stil'}).evaluate(e=>e.click());await page.locator('.sheetbox').getByRole('button',{name:'Bruk på alle 20'}).click()
      await page.waitForSelector('.sheetbox',{state:'detached'});assert.equal(await page.locator('.tile').count(),20);assert.match(await page.locator('.said').first().innerText(),/nei\.exe: filtypen støttes ikke/)
      await page.getByRole('button',{name:'Velg flere'}).click();await page.locator('.tile').nth(0).click();await page.locator('.tile').nth(1).click();await page.getByRole('button',{name:'Sammenlign'}).click();assert.equal(await page.locator('.compare figure').count(),2)
      // Wait for the originals, not the temporary thumbnails. Closing the
      // dialog revokes the object URLs and can interrupt WebKit's decoder.
      await page.waitForFunction(()=>document.querySelectorAll('.compare figure img[src^="blob:"]').length===2)
      await page.locator('.compare figure img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())))
      await page.getByRole('button',{name:'Lukk',exact:true}).click()
      await page.getByRole('button',{name:'Merk',exact:true}).click();await page.locator('.sheetbox').getByRole('checkbox',{name:'Skjermoppsett'}).evaluate(e=>e.click());await page.locator('.sheetbox').getByRole('radio',{name:'Høy'}).check();await page.getByRole('button',{name:'Bruk på alle 2'}).click();await page.waitForSelector('.sheetbox',{state:'detached'})
      await page.getByText('Filtrer og sorter').click();await page.locator('.inline').getByRole('checkbox',{name:'Skjermoppsett'}).evaluate(e=>e.click());assert.equal(await page.locator('.tile').count(),2)
      // The same picture again must not make a second copy.
      await page.locator('.inline').getByRole('checkbox',{name:'Skjermoppsett'}).evaluate(e=>e.click())
      await page.setInputFiles('#nyefiler',[files[0]]);await page.getByText('1 fantes fra før').waitFor();assert.equal(await page.locator('.tile').count(),20)
      await page.screenshot({path:path.join(out,'lab-'+size+'-board.png')})
      // One reference: words, a pinned comment and another lab.
      await page.locator('.tile').first().click();await page.waitForSelector('.pinframe img')
      await page.getByRole('button',{name:'Kommenter et sted i bildet'}).click();await page.locator('.pinframe').click({position:{x:40,y:60}});await page.locator('.pinrow input').fill('Denne knappen');await page.getByLabel('Hva skal vi hente fra den?').fill('Avrundede kort')
      await page.locator('fieldset').filter({hasText:'Brukes i'}).getByRole('checkbox',{name:'UI & Interactions'}).evaluate(e=>e.click())
      await page.screenshot({path:path.join(out,'lab-'+size+'-reference.png')})
      await page.reload();await page.waitForSelector('.pinrow');assert.equal(await page.locator('.pinrow input').inputValue(),'Denne knappen');assert.equal(await page.getByLabel('Hva skal vi hente fra den?').inputValue(),'Avrundede kort')
      await page.locator('.pinframe img').evaluate(img=>img.decode())
      await page.goto(url+'#lab/ui/inspiration');await page.waitForSelector('.tile');assert.equal(await page.locator('.tile').count(),1)
      // A brief carries the owner's words and limits.
      await page.goto(url+'#lab/combat/documentation/brief');await page.getByLabel('Hva skal lages eller forbedres?').fill('Ny plassering');await page.getByRole('button',{name:'Lag oppdrag',exact:true}).click();await page.waitForSelector('.brief:visible')
      const brief=await page.locator('.brief').inputValue();for(const t of ['Avrundede kort','Denne knappen','Hovedspillet er fryst','bare på eierens enhet'])assert.ok(brief.includes(t),t)
      // Share, then read everything on a second device.
      await page.goto(url+'#inspirasjon');await page.getByText('Del med Claude, ChatGPT og andre enheter').click();await page.getByLabel('Navn på mappen').fill('test/refs');await page.getByLabel('Nøkkel',{exact:true}).fill('prøve');await page.getByRole('button',{name:'Koble til',exact:true}).click()
      await page.getByRole('button',{name:'Synkroniser nå'}).click();await page.getByText(/^Synkronisert\./).waitFor({timeout:30000});await page.getByText('Alt på denne enheten er delt.').waitFor()
      assert.equal([...git.files().keys()].filter(k=>k.startsWith('files/')).length,20);assert.ok(git.files().has('labs/combat.md'))
      const other=await open(390,844,git);await other.page.goto(url+'#inspirasjon');await other.page.getByText('Del med Claude, ChatGPT og andre enheter').click();await other.page.getByLabel('Navn på mappen').fill('test/refs');await other.page.getByLabel('Nøkkel',{exact:true}).fill('prøve');await other.page.getByRole('button',{name:'Koble til',exact:true}).click();await other.page.getByRole('button',{name:'Synkroniser nå'}).click()
      await other.page.getByText(/^Synkronisert\./).waitFor({timeout:30000})
      await other.page.waitForFunction(()=>document.querySelectorAll('.tile').length===20,null,{timeout:30000}).catch(async()=>{await other.page.reload();await other.page.waitForSelector('.tile')});assert.equal(await other.page.locator('.tile').count(),20)
      await other.page.locator('.tile').first().click()
      await other.page.locator('.pinframe img').waitFor({state:'visible'})
      await other.page.locator('.pinframe img').evaluate(async img=>{
        await img.decode()
        await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
      })
      // The opened image may create a read receipt. Let the private test server
      // finish pending writes before dropping its browser context.
      const settled=async p=>{
        await p.locator('.header-sync[data-sync="synced"]').waitFor()
        await p.waitForFunction(async()=>{
          const s=await import('./studio.mjs'),w=await s.studio()
          return !s.syncInProgress()&&!w.pending(s.connection()?.repo)
        })
      }
      await settled(other.page)
      await other.page.waitForLoadState('networkidle')
      await other.context.close()
      // One tap approves, one takes it back, and the log remembers both. Old addresses still work.
      await page.goto(url+'#lab/combat/approval');await page.waitForSelector('.journey');const c=page.locator('article').filter({hasText:'C · Alternative UI'}),steps=()=>c.locator('.journey .done span').allInnerTexts()
      await c.getByRole('button',{name:'Godkjenn',exact:true}).click();await c.getByRole('button',{name:'Klar for spillet'}).waitFor();assert.ok((await steps()).includes('Godkjent'));await page.screenshot({path:path.join(out,'lab-'+size+'-approval.png')})
      await c.getByRole('button',{name:'Angre'}).click();await page.locator('.sheetbox button.gold').click();await c.getByRole('button',{name:'Godkjenn',exact:true}).waitFor();assert.ok(!(await steps()).includes('Godkjent'));await c.getByRole('button',{name:'Godkjenn',exact:true}).click();await c.getByRole('button',{name:'Klar for spillet'}).waitFor()
      await settled(page)
      const say=(n,title,more)=>({number:n,title,body:'Kort forklaring '+n+'.\n\n<img src=x onerror=alert(1)>',state:'closed',created_at:'2026-12-25T08:00:00Z',merged_at:'2026-12-25T09:00:00Z',head:{ref:'claude/x'},...more}),pulls=r=>r.fulfill({json:[say(21,'Rettet en feil i portalen'),say(22,'Forkastet',{merged_at:null}),say(23,'Noe nytt på vei',{merged_at:null,state:'open'})]})
      await context.route('https://api.github.com/**/pulls?**',pulls);await page.goto(url+'#eier');await page.getByText('Rettet en feil i portalen').waitFor();await page.waitForLoadState('networkidle');await page.reload();await page.getByRole('heading',{name:'Logg',exact:true}).waitFor();await page.getByText('Rettet en feil i portalen').waitFor();await page.getByText('Under arbeid').waitFor();assert.equal(await page.getByText('Forkastet').count(),0);await page.getByText('Combat · C · Alternative UI: Godkjenning angret').waitFor()
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'the log is too wide');await page.screenshot({path:path.join(out,'lab-'+size+'-log.png')});await page.getByRole('radio',{name:'Portal og spill'}).evaluate(e=>e.click());assert.equal(await page.getByText('Godkjenning angret').count(),0);await context.unroute('https://api.github.com/**/pulls?**',pulls)
      assert.deepEqual(await page.evaluate(()=>[localStorage.getItem('windfarers-arena-v1'),localStorage.getItem('windfarers-bloodline-v2')]),['spillerens','spillerens'])
      assert.deepEqual(errors,[]);await context.close();console.log('PASS',size)
    }
    if(!process.env.QA_BROWSER){
      // The key to the shared folder is remembered behind a virtual fingerprint.
      const git=hub(),{context,page}=await open(390,844,git),here=url.replace('127.0.0.1','localhost'),cdp=await context.newCDPSession(page)
      await cdp.send('WebAuthn.enable');const {authenticatorId}=await cdp.send('WebAuthn.addVirtualAuthenticator',{options:{protocol:'ctap2',ctap2Version:'ctap2_1',transport:'internal',hasResidentKey:true,hasUserVerification:true,isUserVerified:true,hasPrf:true,automaticPresenceSimulation:true}})
      // The GitHub key is remembered only as a locked box, and opens again.
      await page.goto(here+'#inspirasjon');await page.getByText('Del med Claude, ChatGPT og andre enheter').click();await page.getByLabel('Navn på mappen').fill('test/refs');await page.getByLabel('Nøkkel',{exact:true}).fill('hemmelig-prøve');await page.getByLabel(/Husk på denne enheten/).check();await page.getByRole('button',{name:'Koble til',exact:true}).click();await page.getByText(/^Koblet til( og husket|\. Trykk)/).waitFor();if(await page.getByRole('button',{name:'Husk koblingen'}).count())await page.getByRole('button',{name:'Husk koblingen'}).click();await page.getByText('Koblet til og husket').waitFor()
      const kept=await page.evaluate(()=>JSON.stringify([{...localStorage},{...sessionStorage}]));assert.ok(kept.includes('dragon-isles-shared-folder')&&!kept.includes('hemmelig'));await page.reload();await page.getByRole('button',{name:'Lås opp og synkroniser'}).click();await page.getByText(/^Synkronisert\./).waitFor()
      await page.getByRole('button',{name:'Koble fra'}).click();assert.equal(await page.evaluate(()=>localStorage.getItem('dragon-isles-shared-folder')),null)
      await context.close();console.log('PASS locked connection')
    }
    const {page}=await open(390,844);await page.goto(origin+'/development-center/#functions');await page.waitForSelector('.labs');assert.match(page.url(),/docs\/development-center\/#functions$/);console.log('PASS short address')
  }catch(e){console.log('Page errors:',errors.slice(0,5),'Said:',await last?.locator('.said').allInnerTexts().catch(()=>[]));await last?.screenshot({path:path.join(out,'failed.png')}).catch(()=>{});throw e}finally{await browser.close();server.close()}
})().then(()=>{
  if(!process.env.QA_BROWSER)require('node:child_process').execFileSync(process.execPath,['studio/development-center/smart-sync-mobile.cjs'],{stdio:'inherit'})
}).catch(e=>{console.error(e);process.exit(1)})

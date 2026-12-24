// Plays and uses the Functions Lab the way the owner would. Writes screens to
// qa-results. GitHub is replaced by a small private repo in memory.
const assert=require('node:assert/strict')
const {createServer}=require('node:http')
const {readFile,mkdir}=require('node:fs/promises')
const path=require('node:path')
const playwright=require('playwright')
const root=path.resolve(__dirname,'..'),out=path.join(root,'qa-results')
const types={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png'}
const server=createServer(async(q,r)=>{
  const file=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'))
  try{if(!file.startsWith(root+path.sep))throw 0;const body=await readFile(file);r.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});r.end(body)}catch{r.writeHead(404);r.end()}
})
function hub(){
  const g={blobs:new Map(),trees:new Map(),commits:new Map(),head:null,n:0},id=()=>(++g.n).toString(16).padStart(40,'0'),keep=b=>{const s=id();g.blobs.set(s,b);return s}
  const seed=f=>{const t=id();g.trees.set(t,f);const c=id();g.commits.set(c,{tree:t,parent:g.head});g.head=c}
  g.files=()=>g.head?g.trees.get(g.commits.get(g.head).tree):new Map()
  g.serve=async route=>{
    const q=route.request(),p=q.url().replace('https://api.github.com/repos/test/refs',''),m=q.method(),body=q.postData()?JSON.parse(q.postData()):null
    const send=(status,json)=>route.fulfill({status,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(json)})
    if(m==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}})
    if(p==='')return send(200,{private:true,permissions:{push:true},default_branch:'main',full_name:'test/refs'})
    if(p==='/git/ref/heads/main')return g.head?send(200,{object:{sha:g.head}}):send(409,{})
    if(p.startsWith('/git/commits/'))return send(200,{tree:{sha:g.commits.get(p.slice(13)).tree}})
    if(p.startsWith('/git/trees/')&&m==='GET')return send(200,{tree:[...g.trees.get(p.slice(11).split('?')[0])].map(([path,sha])=>({path,sha,type:'blob'}))})
    if(p.startsWith('/git/blobs/')&&m==='GET')return route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},body:g.blobs.get(p.slice(11))})
    if(p.startsWith('/contents/files/'))return route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},body:g.blobs.get(g.files().get(p.slice(10)))})
    if(p.startsWith('/contents/')){seed(new Map([['README.md',keep(Buffer.from('x'))]]));return send(201,{})}
    if(p==='/git/blobs')return send(201,{sha:keep(Buffer.from(body.content,'base64'))})
    if(p==='/git/trees'){const f=new Map(g.trees.get(body.base_tree));for(const t of body.tree)f.set(t.path,t.sha||keep(Buffer.from(t.content)));const t=id();g.trees.set(t,f);return send(201,{sha:t})}
    if(p==='/git/commits'){const c=id();g.commits.set(c,{tree:body.tree,parent:body.parents[0]});return send(201,{sha:c})}
    if(p.startsWith('/git/refs/')){g.head=body.sha;return send(200,{})}
    return send(404,{})
  }
  return g
}
;(async()=>{
  await mkdir(out,{recursive:true});await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const origin='http://127.0.0.1:'+server.address().port,url=origin+'/docs/development-center/'
  const browser=await playwright[process.env.QA_BROWSER||'chromium'].launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:process.env.QA_BROWSER?[]:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  const errors=[]
  async function open(width,height,git){
    const context=await browser.newContext({viewport:{width,height},hasTouch:width<900,acceptDownloads:true}),page=await context.newPage()
    if(git)await context.route('https://api.github.com/**',git.serve)
    page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>m.type()==='error'&&!/api\.github\.com|status of 409/.test(m.text())&&errors.push(m.text()));page.on('response',r=>r.status()>=400&&r.url().startsWith(origin)&&errors.push(r.status()+' '+r.url()))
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
      await page.goto(url);await page.waitForSelector('.quick')
      await page.evaluate(()=>{localStorage.setItem('windfarers-arena-v1','spillerens');localStorage.setItem('windfarers-bloodline-v2','spillerens')})
      // One tap from the first screen to a running fight.
      await page.click('.quick');await page.frameLocator('.fight iframe').locator('body[data-ready=true]').waitFor({timeout:60000})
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
      await page.getByRole('radio',{name:'Pergament'}).evaluate((e,tall)=>e.scrollIntoView({block:tall?'start':'center'}),height>500);await page.getByRole('radio',{name:'Pergament'}).check();await page.frameLocator('.phone iframe').locator('body[data-lab-skin=parchment][data-ready=true]').waitFor({timeout:60000})
      // Twenty screenshots, tagged in one go, then one of them differently.
      await page.click('.tabs a[href$=inspiration]');await page.waitForSelector('#nyefiler',{state:'attached'})
      const files=[];for(let i=1;i<=20;i++)files.push({name:'Skjerm '+i+'.png',mimeType:'image/png',buffer:await png(page,i)})
      await page.setInputFiles('#nyefiler',[...files,{name:'nei.exe',mimeType:'x/y',buffer:Buffer.from('x')}]);await page.locator('.sheetbox').getByText('Merk 20 referanser').waitFor()
      await page.getByRole('checkbox',{name:'Visual Design'}).check({force:true});await page.locator('.sheetbox').getByRole('button',{name:'Bruk på alle 20'}).click()
      await page.waitForSelector('.sheetbox',{state:'detached'});assert.equal(await page.locator('.tile').count(),20);assert.match(await page.locator('.said').first().innerText(),/nei\.exe: filtypen støttes ikke/)
      await page.getByRole('button',{name:'Velg flere'}).click();await page.locator('.tile').nth(0).click();await page.locator('.tile').nth(1).click();await page.getByRole('button',{name:'Sammenlign'}).click();assert.equal(await page.locator('.compare figure').count(),2);await page.getByRole('button',{name:'Lukk',exact:true}).click()
      await page.getByRole('button',{name:'Merk',exact:true}).click();await page.locator('.sheetbox').getByRole('checkbox',{name:'UI Layout'}).check({force:true});await page.locator('.sheetbox').getByRole('radio',{name:'Høy'}).check();await page.getByRole('button',{name:'Bruk på alle 2'}).click();await page.waitForSelector('.sheetbox',{state:'detached'})
      await page.getByText('Filtrer og sorter').click();await page.locator('.inline').getByRole('checkbox',{name:'UI Layout'}).check({force:true});assert.equal(await page.locator('.tile').count(),2)
      // The same picture again must not make a second copy.
      await page.locator('.inline').getByRole('checkbox',{name:'UI Layout'}).uncheck({force:true})
      await page.setInputFiles('#nyefiler',[files[0]]);await page.locator('.sheetbox').waitFor();await page.getByRole('button',{name:'Lukk',exact:true}).click();assert.equal(await page.locator('.tile').count(),20)
      await page.screenshot({path:path.join(out,'lab-'+size+'-board.png')})
      // One reference: words, a pinned comment and another lab.
      await page.locator('.tile').first().click();await page.waitForSelector('.pinframe img')
      await page.getByRole('button',{name:'Kommenter et sted i bildet'}).click();await page.locator('.pinframe').click({position:{x:40,y:60}});await page.locator('.pinrow input').fill('Denne knappen');await page.getByLabel('Hva skal vi hente fra den?').fill('Avrundede kort')
      await page.locator('fieldset').filter({hasText:'Brukes i'}).getByRole('checkbox',{name:'UI & Interactions'}).check({force:true})
      await page.screenshot({path:path.join(out,'lab-'+size+'-reference.png')})
      await page.reload();await page.waitForSelector('.pinrow');assert.equal(await page.locator('.pinrow input').inputValue(),'Denne knappen');assert.equal(await page.getByLabel('Hva skal vi hente fra den?').inputValue(),'Avrundede kort')
      await page.goto(url+'#lab/ui/inspiration');await page.waitForSelector('.tile');assert.equal(await page.locator('.tile').count(),1)
      // A brief carries the owner's words and limits.
      await page.goto(url+'#lab/combat/documentation/brief');await page.getByLabel('Hva skal lages eller forbedres?').fill('Ny plassering');await page.getByRole('button',{name:'Lag oppdrag',exact:true}).click();await page.waitForSelector('.brief:visible')
      const brief=await page.locator('.brief').inputValue();for(const t of ['Avrundede kort','Denne knappen','Hovedspillet er fryst','bare på eierens enhet'])assert.ok(brief.includes(t),t)
      // Share, then read everything on a second device.
      await page.goto(url+'#inspirasjon');await page.getByText('Del med Claude, ChatGPT og andre enheter').click();await page.getByLabel('Navn på mappen').fill('test/refs');await page.getByLabel('Nøkkel').fill('prøve');await page.getByRole('button',{name:'Koble til'}).click()
      await page.getByRole('button',{name:'Synkroniser nå'}).click();await page.getByText(/^Synkronisert\./).waitFor({timeout:30000});await page.getByText('Alt på denne enheten er delt.').waitFor()
      assert.equal([...git.files().keys()].filter(k=>k.startsWith('files/')).length,20);assert.ok(git.files().has('labs/combat.md'))
      const other=await open(390,844,git);await other.page.goto(url+'#inspirasjon');await other.page.getByText('Del med Claude, ChatGPT og andre enheter').click();await other.page.getByLabel('Navn på mappen').fill('test/refs');await other.page.getByLabel('Nøkkel').fill('prøve');await other.page.getByRole('button',{name:'Koble til'}).click();await other.page.getByRole('button',{name:'Synkroniser nå'}).click()
      await other.page.waitForFunction(()=>document.querySelectorAll('.tile').length===20,null,{timeout:30000}).catch(async()=>{await other.page.reload();await other.page.waitForSelector('.tile')});assert.equal(await other.page.locator('.tile').count(),20)
      await other.page.locator('.tile').first().click();await other.page.waitForSelector('.pinframe img');await other.context.close()
      // Approval is a deliberate act with a trace.
      await page.goto(url+'#lab/combat/approval');await page.waitForSelector('.pipe');await page.getByRole('button',{name:'Godkjenn',exact:true}).nth(1).click();await page.locator('.sheetbox button.gold').click();await page.waitForSelector('.sheetbox',{state:'detached'})
      assert.equal(await page.locator('.pipe').nth(2).locator('.now').innerText(),'Approved');await page.getByText('Prototype → Approved').waitFor()
      await page.reload();await page.waitForSelector('.pipe');assert.equal(await page.locator('.pipe').nth(2).locator('.now').innerText(),'Approved')
      assert.deepEqual(await page.evaluate(()=>[localStorage.getItem('windfarers-arena-v1'),localStorage.getItem('windfarers-bloodline-v2')]),['spillerens','spillerens'])
      assert.deepEqual(errors,[]);await context.close();console.log('PASS',size)
    }
    const {page}=await open(390,844);await page.goto(origin+'/development-center/#functions');await page.waitForSelector('.labs');assert.match(page.url(),/docs\/development-center\/#functions$/);console.log('PASS short address')
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})

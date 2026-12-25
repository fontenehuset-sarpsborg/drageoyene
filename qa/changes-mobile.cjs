// The owner's yes and no on a phone with Face ID, against a GitHub that lives
// in memory. Nothing here touches the real project.
const assert=require('node:assert/strict')
const {mkdir}=require('node:fs/promises')
const path=require('node:path')
const {chromium}=require('playwright')
const {root,server}=require('./portal-stage.cjs')
const out=path.join(root,'qa-results')
;(async()=>{
  await mkdir(out,{recursive:true});await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const url='http://localhost:'+server.address().port+'/docs/development-center/',browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined}),errors=[]
  const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true}),page=await context.newPage();page.setDefaultTimeout(30000)
  page.on('pageerror',e=>errors.push(e.message))
  const base='100644 blob',main=[['docs/app.js','a'],['docs/development-center/app.mjs','b']],g={auth:[],calls:[],open:new Map()}
  for(const [n,title,file,body] of [[21,'Rett opp en feil i kampen','docs/app.js','Dragen angrep to ganger når du trykket raskt. Nå angriper den én gang.\n\n## Tester\n\n- Bestått'],[22,'Lettere for telefonen','docs/development-center/app.mjs','Siden er kortere.'],[23,'Ny farge på knappen','docs/development-center/app.mjs','Knappen blir grønn.\n\n<img src=x onerror=alert(1)>'],[24,'Fjerde','docs/development-center/app.mjs','Venter.']])g.open.set(n,{number:n,title,body,file,head:'h'+n,tree:main.map(([p,s])=>[p,p===file?s+n:s]),extra:[],state:'open'})
  const pull=p=>({number:p.number,title:p.title,body:p.body,state:p.state,draft:false,merged:!!p.merged,created_at:'2026-12-25T08:00:00Z',user:{login:'claude'},base:{ref:'main'},mergeable:true,mergeable_state:'clean',merge_commit_sha:'merge-'+p.head,head:{sha:p.head,ref:'gren-'+p.number,repo:{full_name:'fontenehuset-sarpsborg/drageoyene'}}})
  await context.route('https://api.github.com/**',async route=>{
    const q=route.request(),m=q.method(),p=decodeURIComponent(q.url().split('/drageoyene')[1]||''),body=q.postData()?JSON.parse(q.postData()):null,send=(status,json)=>route.fulfill({status,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(json)})
    if(m==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}})
    const token=q.headers().authorization||'';if(token)g.auth.push(token);if(m!=='GET'){if(p!=='/git/blobs')g.calls.push(m+' '+p);if(token!=='Bearer hemmelig-test')return send(401,{})}
    const by=h=>[...g.open.values()].find(x=>x.head===h),n=Number((p.match(/^\/(?:pulls|issues)\/(\d+)/)||[])[1]),x=g.open.get(n)
    if(p==='/git/blobs')return send(201,{sha:'x'})
    if(p.startsWith('/pulls?'))return send(200,[...g.open.values()].filter(v=>v.state==='open').map(pull))
    if(p.endsWith('/merge')){assert.equal(body.sha,x.head);x.merged=true;x.state='closed';return send(200,{merged:true})}
    if(p.endsWith('/comments')){x.comment=body.body;return send(201,{})}
    if(/^\/pulls\/\d+$/.test(p)){if(m==='PATCH')x.state=body.state;return send(200,pull(x))}
    if(p==='/git/ref/heads/main')return send(200,{object:{sha:'main'}})
    if(p.startsWith('/git/commits/')){const s=p.slice(13);return send(200,{tree:{sha:'t-'+s},parents:[]})}
    if(p.startsWith('/git/trees/')){const s=p.slice(11).split('?')[0].slice(2),v=s==='main'?null:by(s.slice(6)),l=v?[...v.tree,...v.extra]:main;return send(200,{tree:l.map(([path,sha])=>({path,sha,mode:'100644',type:'blob'}))})}
    if(p.includes('/check-runs')){const v=by(p.split('/')[2]),locked=v.file==='docs/app.js'&&!v.signed;return send(200,{check_runs:[{id:1,name:'portal',status:'completed',conclusion:'success'},{id:2,name:'owner-approval',status:'completed',conclusion:locked?'failure':'success'}].filter(r=>!p.includes('check_name')||r.name==='owner-approval')})}
    if(p.startsWith('/contents/')){if(m==='GET')return send(404,{});const v=[...g.open.values()].find(v=>body.branch==='gren-'+v.number),old=v.head;v.signed=JSON.parse(Buffer.from(body.content,'base64'));v.head+='s';v.extra=[['approvals/pr-'+v.number+'.json','z']];return send(201,{commit:{sha:v.head,parents:[{sha:old}]}})}
    return send(404,{})
  })
  try{
    const cdp=await context.newCDPSession(page);await cdp.send('WebAuthn.enable');const {authenticatorId}=await cdp.send('WebAuthn.addVirtualAuthenticator',{options:{protocol:'ctap2',ctap2Version:'ctap2_1',transport:'internal',hasResidentKey:true,hasUserVerification:true,isUserVerified:true,hasPrf:true,automaticPresenceSimulation:true}})
    let looks=0;cdp.on('WebAuthn.credentialAsserted',()=>looks++)
    let keys=[];await context.route('**/development-center/owner-keys.json',async route=>{const x=await(await route.fetch()).json();x.keys=keys;await route.fulfill({json:x})})
    await page.goto(url+'#eier');await page.getByRole('button',{name:'Lag eiernøkkel'}).click();await page.getByText('Venter på registrering').waitFor();keys=await page.evaluate(async()=>(await(await import('./studio.mjs')).studio()).all('ownerkey').map(r=>r.key));await page.reload()
    await page.goto(url);await page.getByText('4 endringer venter på deg').waitFor();await page.screenshot({path:path.join(out,'changes-home.png')});await page.getByRole('link',{name:/Endringer/}).first().click()
    const card=t=>page.locator('.change').filter({hasText:t});await card('Rett opp').getByText('Endrer spillet: 1 fil').waitFor();await card('Ny farge').getByText('Endrer ikke spillet').waitFor();assert.ok(await card('Rett opp').getByRole('button',{name:'Godta'}).isDisabled());for(const t of ['Rett opp','Ny farge']){const [a,b]=await Promise.all([card(t).boundingBox(),card(t).locator('.tag').last().boundingBox()]);assert.ok(b.y>a.y&&b.y<a.y+a.height,'the label is outside its card')}
    await page.screenshot({path:path.join(out,'changes-setup.png'),fullPage:true})
    // Once: the GitHub key, locked with Face ID.
    const link=await page.getByRole('link',{name:'Lag nøkkelen på GitHub'}).getAttribute('href');assert.match(link,/contents=write&pull_requests=write/);assert.doesNotMatch(link,/workflows|administration/)
    await page.getByLabel('GitHub-nøkkel').fill('feil');await page.getByRole('button',{name:'Lagre med Face ID'}).click();await page.getByText('Nøkkelen virker ikke lenger').waitFor();assert.equal(await page.evaluate(()=>localStorage.getItem('dragon-isles-approve')),null)
    await page.getByLabel('GitHub-nøkkel').fill('hemmelig-test');await page.getByRole('button',{name:'Lagre med Face ID'}).click();await page.getByText('Gjør dette én gang').waitFor({state:'detached'})
    assert.ok(!(await page.evaluate(()=>JSON.stringify([{...localStorage},{...sessionStorage}]))).includes('hemmelig'));await page.reload();await card('Rett opp').getByText('Endrer spillet').waitFor();await page.waitForTimeout(300);await page.screenshot({path:path.join(out,'changes.png'),fullPage:true})
    // Yes to the frozen game: one tap, one look, signed and merged.
    looks=0;await card('Rett opp').getByRole('button',{name:'Godta'}).click();await page.getByText('Godtatt og flettet inn').waitFor();assert.equal(looks,1,'more than one look');const s=g.open.get(21).signed;assert.ok(g.open.get(21).merged)
    assert.equal(await page.evaluate(async([r])=>{const [a,o]=await Promise.all([import('./approval.mjs'),import('./owner-data.mjs')]);return a.check(r,o.owner())},[s]),'owner');assert.equal(s.statement.action,'release')
    // Yes to an ordinary change: no signature is needed, still one look.
    looks=0;await card('Lettere').getByRole('button',{name:'Godta'}).click();await page.waitForFunction(()=>[...document.querySelectorAll('.change')].filter(c=>c.textContent.includes('Godtatt og flettet inn')).length===2);assert.equal(looks,1);assert.ok(g.open.get(22).merged&&!g.open.get(22).signed)
    // No, with a reason.
    await card('Ny farge').getByRole('button',{name:'Avslå'}).click();await page.getByLabel(/^Hvorfor/).fill('Jeg vil ha gull');await page.getByRole('button',{name:'Avslå med Face ID'}).click();await page.getByText('Den er lukket, og ingenting er slettet.').waitFor();assert.equal(g.open.get(23).state,'closed');assert.match(g.open.get(23).comment,/> Jeg vil ha gull/)
    // Nobody at the phone: nothing is sent.
    const before=g.calls.length;await cdp.send('WebAuthn.setUserVerified',{authenticatorId,isUserVerified:false});await page.evaluate(()=>{const o=navigator.credentials.get.bind(navigator.credentials);navigator.credentials.get=x=>{x.publicKey.timeout=1500;return o(x)}});await card('Fjerde').getByRole('button',{name:'Godta'}).click();await card('Fjerde').getByText(/avbrutt|kunne ikke/).waitFor({timeout:130000});assert.equal(g.calls.length,before);
    g.open.get(24).state='closed'
    await page.getByRole('button',{name:'Oppdater listen'}).click();await page.getByText('Ingen endringer venter på deg.').waitFor();for(const [w,h] of [[320,568],[568,320],[1280,800]]){await page.setViewportSize({width:w,height:h});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))}
    assert.deepEqual(errors,[]);console.log('PASS one look says yes, a reason says no, and nothing is sent without the owner')
  }catch(e){console.log('Page errors:',errors,'Said:',await page.locator('.said').allInnerTexts().catch(()=>[]),g.calls);await page.screenshot({path:path.join(out,'failed.png'),fullPage:true}).catch(()=>{});throw e}finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})

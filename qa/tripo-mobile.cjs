// Models made at Tripo, fetched by the owner on a phone. Tripo and GitHub live in
// memory: one file may be read by the page, one is refused, one has run out.
const assert=require('node:assert/strict')
const {mkdir,readFile}=require('node:fs/promises')
const {createHash}=require('node:crypto')
const path=require('node:path')
const playwright=require('playwright')
const {root,server,hub,quiet}=require('./portal-stage.cjs')
const out=path.join(root,'qa-results'),sha=b=>createHash('sha256').update(b).digest('hex')
;(async()=>{
  await mkdir(out,{recursive:true});await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const url='http://127.0.0.1:'+server.address().port+'/docs/development-center/',browser=await playwright[process.env.QA_BROWSER||'chromium'].launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:process.env.QA_BROWSER?[]:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  const {clean}=await import('../docs/development-center/workspace.mjs'),{delivery}=await import('../studio/development-center/deliver.mjs')
  // The smallest whole model: one coloured triangle.
  const glb=n=>{const b=Buffer.alloc(36);[0,0,0,4,0,0,0,5,n].forEach((v,i)=>b.writeFloatLE(v,i*4));let j=JSON.stringify({asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0},material:0}]}],materials:[{pbrMetallicRoughness:{baseColorFactor:[.8,.3,.1,1]},doubleSided:true}],accessors:[{bufferView:0,componentType:5126,count:3,type:'VEC3',min:[0,0,Math.min(0,n)],max:[4,5,Math.max(0,n)]}],bufferViews:[{buffer:0,byteLength:36}],buffers:[{byteLength:36}]});j=j.padEnd(Math.ceil(j.length/4)*4);const h=Buffer.alloc(20);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(28+j.length+36,8);h.writeUInt32LE(j.length,12);h.write('JSON',16);const c=Buffer.alloc(8);c.writeUInt32LE(36);c.write('BIN\0',4);return Buffer.concat([h,Buffer.from(j),c,b])}
  const site='https://tripo-data.rg1.data.tripo3d.com/',id=n=>'01a2ad11-cad1-70e2-91ef-e457146d0c2'+n,later=new Date(Date.now()+864e5).toISOString()
  const make=(n,title,x)=>delivery({title,category:'architecture',arch:'titan',by:'Claude',note:'Tung vokterdrage.',how:'Fire referansebilder.',prompt:'A gentle giant',url:site+n+'.glb?Policy=hemmelig'+n,expires:later,tripo:{model:id(n)},...x})
  const orders=[make(1,'Titan'),make(2,'Hydra',{arch:'hydra'}),make(3,'Drake',{arch:'drake',expires:'2026-01-01T00:00:00Z'})],bytes={1:glb(1),2:glb(2)},errors=[],git=hub()
  const page0=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});await page0.route('https://api.github.com/**',git.serve);await quiet(page0)
  await page0.route('https://*.data.tripo3d.com/**',r=>/\/1\.glb/.test(r.request().url())?r.fulfill({status:200,headers:{'access-control-allow-origin':'*'},body:bytes[1]}):r.fulfill({status:403,contentType:'text/html',body:'<!DOCTYPE html>Sorry, you have been blocked'}))
  const page=await page0.newPage();page.setDefaultTimeout(process.env.CI?90000:40000);page.on('pageerror',e=>errors.push(e.message))
  // What Claude does: one commit with a record for each model.
  const read=p=>JSON.parse(git.blobs.get(git.files().get(p))),push=async list=>{const call=(p,m,b)=>page.evaluate(([p,m,b])=>fetch('https://api.github.com/repos/test/refs'+p,{method:m,body:b&&JSON.stringify(b)}).then(r=>r.json()),[p,m,b]);const c=await call('/git/ref/heads/main','GET'),k=await call('/git/commits/'+c.object.sha,'GET'),t=await call('/git/trees','POST',{base_tree:k.tree.sha,tree:list.map(r=>({path:'workspace/delivery/'+r.id+'.json',content:JSON.stringify(r)}))}),n=await call('/git/commits','POST',{message:'x',tree:t.sha,parents:[c.object.sha]});await call('/git/refs/heads/main','PATCH',{sha:n.sha})}
  try{
    await page.goto(url);await page.getByText('Bare på denne enheten').waitFor();await page.getByRole('link',{name:'Del med Claude',exact:true}).click()
    await page.getByText('Del med Claude, ChatGPT og andre enheter').click();await page.getByLabel('Navn på mappen').fill('test/refs');await page.getByLabel('Nøkkel',{exact:true}).fill('prøve');await page.getByRole('button',{name:'Koble til',exact:true}).click();await page.getByRole('button',{name:'Synkroniser nå'}).click();await page.getByText(/^Synkronisert\./).waitFor()
    await push(orders);await page.evaluate(()=>{location.hash='#oversikt'});await page.getByRole('button',{name:'Hent nytt'}).click()
    // Titan may be read by the page and comes in untouched. Hydra is refused.
    const shared=async t=>{for(let i=0;i<160;i++){const d=[...git.files().keys()].filter(p=>p.startsWith('workspace/delivery/')).map(read).find(d=>d.title===t);if(d.state==='fetched')return d;await page.waitForTimeout(250)}throw Error(t+' was not shared by itself')}
    await page.getByText('Se på Titan').waitFor();await page.getByText('Hydra er klar').waitFor();const d=await shared('Titan'),badge=page.locator('nav .badge');assert.equal(await badge.innerText(),'2');await page.screenshot({path:path.join(out,'tripo-home.png')})
    assert.ok(!JSON.stringify(d).includes('hemmelig'),'the address was kept');assert.ok(git.files().has('files/'+sha(bytes[1])+'.glb'));const v=read('workspace/version/'+d.version+'.json');assert.equal(v.arch,'titan');assert.deepEqual(v.tripo,{model:id(1)});assert.equal([...git.files().keys()].filter(p=>p.startsWith('workspace/version/')).length,1,'fetched more than once');console.log('PASS a new model comes in by itself')
    const card=t=>page.locator('[data-delivery]').filter({hasText:t});await page.getByText('Hydra er klar').click();await card('Drake').getByText('Lenken er utløpt').waitFor();assert.equal(await card('Drake').getByRole('button').count(),0);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal(await page.locator('.tile .new').count(),1)
    // Refused by Tripo: the way by hand keeps everything that was filled in.
    await card('Hydra').getByText('i to trykk').waitFor();assert.equal(await card('Hydra').getByRole('link',{name:'Last ned filen'}).getAttribute('href'),orders[1].url);await page.screenshot({path:path.join(out,'tripo-by-hand.png')})
    const pick=()=>card('Hydra').locator('input[type=file]'),f=(name,buffer)=>({name,mimeType:'application/octet-stream',buffer});assert.equal(await pick().getAttribute('accept'),null);await pick().setInputFiles(f('feil.txt',Buffer.from('x')));await card('Hydra').getByText('Filtypen støttes ikke').waitFor()
    await pick().setInputFiles(f('tripo_convert.glb',bytes[2]));await page.waitForURL(/#modell\//);await page.getByRole('heading',{name:'Hydra',exact:true}).waitFor();await shared('Hydra');console.log('PASS refused by Tripo, brought in by hand')
    // The number goes down when the owner has said something, and the verdict becomes a lesson.
    assert.equal(await badge.innerText(),'2');await page.locator('#vurdering').getByRole('button',{name:'Be om endringer'}).click();await page.getByLabel('Kommentar (må fylles ut)').fill('For små øyne');await page.locator('.sheetbox button.gold').click();await page.waitForFunction(()=>document.querySelector('nav .badge')?.textContent==='1')
    const at0=page.url();await page.evaluate(()=>{location.hash='#erfaringer'});const les=page.locator('article').filter({hasText:'Hydra'});await les.getByText('Endringer ønsket').waitFor();await les.getByText('For små øyne').waitFor();await page.getByLabel('Kort tittel').fill('Øyne');await page.getByLabel('Hva lærte vi?').fill('Tegn dem store.');await page.getByRole('button',{name:'Lagre'}).click();await page.getByRole('heading',{name:'Øyne'}).waitFor();await page.getByLabel('Søk').fill('store');assert.equal(await page.locator('.cards article').count(),1);await page.screenshot({path:path.join(out,'lessons.png')});await page.goto(at0);console.log('PASS the number falls, and the verdict becomes a lesson')
    // Anything saved goes out by itself, and nothing is sent when nothing changed.
    await page.getByRole('button',{name:'Kommenter',exact:true}).click();await page.getByLabel(/Hva vil du endre/).fill('Flere hoder');await page.getByRole('button',{name:'Lagre kommentar'}).click();for(let i=0;![...git.files().keys()].some(p=>p.startsWith('workspace/feedback/'));i++){if(i>100)throw Error('the comment stayed on the phone');await page.waitForTimeout(250)}
    await page.waitForTimeout(6000);const known=read('assets/LESSONS.json');assert.equal(known.madeAtTripo.find(x=>x.title==='Hydra').ownerSaid[0],'For små øyne');assert.equal(known.lessons[0].title,'Øyne');const at=git.head;await page.waitForTimeout(7000);assert.equal(git.head,at,'it keeps on syncing');console.log('PASS changes are shared by themselves, once')
    assert.deepEqual(errors,[]);assert.ok(orders.every(o=>clean(o)))
  }catch(e){console.log('Page errors:',errors.slice(0,5));await page.screenshot({path:path.join(out,'failed.png')}).catch(()=>{});throw e}finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})

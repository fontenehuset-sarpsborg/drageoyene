// Two isolated browser profiles and one in-memory private repo. No actual
// result, workspace, model, token or owner decision is read or written.
const assert=require('node:assert/strict')
const playwright=require('playwright')
const {server,hub,quiet}=require('./portal-stage.cjs')

// These are the keys on phones running the original Classic and Wyvern builds.
// Seed the old store directly so the test cannot depend on a new outbox or key.
const versions={classic:'classic-af3a5b92-kronesett-1',wyvern:'wyvern-a6a7e7b1-b577ed56-ad003233-havbris-1'}
const families=Object.keys(versions)
const file=family=>'measurements/'+versions[family]+'.json'
const sample=(family,fps,at)=>({
  version:versions[family],phone:true,at,
  clips:(family==='serpent'?['walk','swim','settle']:['walk','flight','landing']).map((clip,i)=>({clip,ms:10000,frames:10*(fps-i),p95:18+i,worst:42+i,triangles:21900+i}))
})
const read=(git,family)=>JSON.parse(git.blobs.get(git.files().get(file(family))).toString())
const overview=async p=>{
  for(const family of families){
    const card=p.locator('.ap-card[href="#pipeline/'+family+'?plan=all"][data-base-progress="100"]')
    await card.waitFor()
    assert.equal(await card.locator('[role="progressbar"]').getAttribute('aria-valuenow'),'1.9')
  }
}
const save=(p,family,fps)=>p.evaluate(async({family,clips})=>{
  const {measurement,proof}=await import('./pipeline/classic-proof.mjs')
  const row=measurement(clips,true,family)
  await proof(row,family)
  return row
},{family,clips:sample(family,fps,0).clips})
const stamp=report=>'time[datetime="'+new Date(report.at).toISOString()+'"]'
// Sjøkrone has a valid historic measurement format. Its readings still travel
// between devices, but the new Adult trial has no mobile score or part library.
const serpent=async(p,report)=>{
  await p.evaluate(()=>{location.hash='pipeline/serpent?age=adult'})
  await p.locator('.ap-next').getByText(/M11b/).waitFor()
  if(report){
    const until=Date.now()+20000
    let shared
    do{
      shared=await p.evaluate(async()=> (await import('./studio.mjs')).phoneResult('serpent'))
      if(shared.status==='Synkronisert'&&shared.row?.at===report.at)break
      await p.waitForTimeout(100)
    }while(Date.now()<until)
    assert.equal(shared.status,'Synkronisert')
    assert.deepEqual(shared.row,report)
    const {testLabels}=await import('../docs/development-center/pipeline/classic-proof.mjs')
    assert.deepEqual(shared.row.clips.map(x=>testLabels('serpent')[x.clip]),['Åling','Svømming','Tilbake på bakken'])
  }
  const info=p.locator('.ap-info')
  assert.equal(await p.locator('.ap-media .ap-plate [role="progressbar"]').getAttribute('aria-valuenow'),'27')
  assert.equal(await info.locator('.ap-measure,a[href*="test=serpent"]').count(),0)
  const steps=await info.locator('.ap-step .ap-between span').allTextContents()
  assert.deepEqual(steps,['3/3','1/3','1/3','11/33','2/2','0/72','0/144','0/3','0/3','0/3','0/6'])
  for(const [width,height] of [[320,568],[390,844]]){
    await p.setViewportSize({width,height})
    await p.evaluate(()=>document.fonts.ready)
    assert.ok(await info.evaluate(el=>document.documentElement.scrollWidth<=innerWidth+1&&el.scrollWidth<=el.clientWidth+1),'horizontal overflow at '+width)
  }
}
const details=async(p,family,report)=>{
  await p.evaluate(id=>{location.hash='pipeline/'+id},family)
  const section=p.locator('.ap-info .ap-measure')
  // The card may first render an older synced reading while IndexedDB opens.
  await section.filter({hasText:'Synkronisert'}).locator(stamp(report)).waitFor()
  const text=await section.innerText()
  assert.match(text,/Mobiltest bestått/)
  for(const {frames,p95} of report.clips){
    assert.ok(text.includes((frames/10)+' b/s'),text)
    assert.ok(text.includes('95 % innen '+p95+' ms'),text)
  }
  for(const [width,height] of [[320,568],[390,844]]){
    await p.setViewportSize({width,height})
    await p.evaluate(()=>document.fonts.ready)
    assert.ok(await section.evaluate(el=>document.documentElement.scrollWidth<=innerWidth+1&&el.scrollWidth<=el.clientWidth+1),'horizontal overflow at '+width)
  }
}

;(async()=>{
  const browser=await playwright[process.env.QA_BROWSER||'chromium'].launch({executablePath:process.env.CHROMIUM_PATH||undefined})
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const origin='http://127.0.0.1:'+server.address().port
  const base=origin+'/docs/development-center/'
  const git=hub(),errors=[]
  git.seedFile('README.md',Buffer.from('Shared private workspace'))
  let concurrent,forced=false
  async function open(seed,project=true){
    const context=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:844},hasTouch:true})
    await context.route('**/*',async route=>{
      const req=route.request(),url=req.url()
      if(url===base+'fixture.html')return route.fulfill({contentType:'text/html',body:'<!doctype html><title>fixture</title>'})
      if(project&&url===base+'data.json'){
        const data=await (await route.fetch()).json()
        data.references.repo='test/refs'
        return route.fulfill({json:data})
      }
      if(url.startsWith(origin+'/'))return route.continue()
      if(!url.startsWith('https://api.github.com/repos/test/refs'))return route.abort()
      if(req.method()==='PATCH'&&url.endsWith('/git/refs/heads/main')){
        const {sha,force}=req.postDataJSON()
        forced ||= force!==false
        const commit=git.commits.get(sha),tree=git.trees.get(commit.tree)
        // Claude advances main while the phone prepares its first commit.
        if(!concurrent&&families.some(f=>tree.has(file(f))))
          concurrent=git.seedFile('notes/claude.md',Buffer.from('Keep this revision'))
        if(commit.parent!==git.head)return route.fulfill({status:409,headers:{'access-control-allow-origin':'*'},body:'{}'})
      }
      return git.serve(route)
    })
    await quiet(context)
    const p=await context.newPage()
    p.on('pageerror',e=>errors.push(e.message))
    p.setDefaultTimeout(30000)
    await p.goto(base+'fixture.html')
    await p.evaluate(async rows=>{
      sessionStorage.setItem('dragon-isles-reference-shelf',JSON.stringify({repo:'test/refs',key:'fixture'}))
      if(rows)await new Promise((resolve,reject)=>{
        const open=indexedDB.open('dragon-isles-measurements',1)
        open.onupgradeneeded=()=>open.result.createObjectStore('measurements')
        open.onerror=()=>reject(open.error)
        open.onsuccess=()=>{
          const db=open.result,tx=db.transaction('measurements','readwrite')
          tx.oncomplete=()=>{db.close();resolve()}
          tx.onabort=()=>reject(tx.error)
          for(const row of rows){
            // No extra fields from old local data should reach the shared file.
            const clips=row.clips.map(c=>({...c,localOnly:'fixture'}))
            tx.objectStore('measurements').put({...row,clips,localOnly:'fixture'},row.version)
          }
        }
      })
    },seed)
    await p.goto(base+'#pipeline')
    await overview(p)
    return p
  }

  try{
    const now=Date.now()-60000
    const original={classic:sample('classic',60,now),wyvern:sample('wyvern',59,now+1000)}
    const unrelated=await open(Object.values(original),false)
    await unrelated.waitForFunction(async()=> (await import('./studio.mjs')).auto.state==='done')
    assert.ok(![...git.files().keys()].some(f=>f.startsWith('measurements/')))
    // Sync completion and workspace notifications must not close the
    // trusted-device prompt while the user is trying to connect.
    await unrelated.goto(base+'#lagring')
    await unrelated.getByText('Automatisk på denne enheten uten Face ID').click()
    await unrelated.evaluate(async()=>{const {studio}=await import('./studio.mjs');(await studio()).changed()})
    await unrelated.waitForTimeout(450)
    assert.ok(await unrelated.getByRole('button',{name:'Husk uten Face ID'}).isVisible(),'connection panel was closed by sync')
    await unrelated.context().close()
    console.log('PASS other private folder receives no measurements')
    const phone=await open(Object.values(original))
    versions.serpent=(await import('../docs/development-center/pipeline/classic-proof.mjs')).versions.serpent
    assert.equal(await phone.locator('.ap-card[href="#pipeline/serpent?plan=all"]').getAttribute('data-base-progress'),'27')
    assert.ok(!git.files().has(file('serpent')))
    for(const family of families){
      await details(phone,family,original[family])
      assert.deepEqual(read(git,family),{schema:1,family,version:versions[family],reports:[original[family]]})
    }
    assert.ok(concurrent)
    assert.equal(git.files().get('notes/claude.md'),concurrent)
    console.log('PASS both legacy measurements, private sync and concurrent update')

    // Simulate the existing confirmation step on the same origin after startup.
    // Returning to Pipeline must upload the new result without another edit.
    await phone.evaluate(()=>{location.hash='creator?test=classic'})
    await phone.locator('.creator-page').waitFor()
    const newer=await save(phone,'classic',58)
    await phone.evaluate(()=>{location.hash='pipeline'})
    await overview(phone)
    await details(phone,'classic',newer)
    assert.equal(read(git,'classic').reports.length,2)
    assert.deepEqual(read(git,'classic').reports.slice().sort((a,b)=>a.at-b.at),[original.classic,newer])
    assert.deepEqual(read(git,'wyvern').reports,[original.wyvern])

    // Multiple offline saves must survive and upload on reconnect, even
    // when Git's head is unchanged and no workspace edits are pending.
    await phone.evaluate(()=>{location.hash='creator?test=wyvern'})
    await phone.locator('.creator-page').waitFor()
    await phone.context().setOffline(true)
    await phone.waitForFunction(()=>!navigator.onLine)
    const cached=await phone.evaluate(async()=> (await import('./studio.mjs')).phoneResult('wyvern'))
    assert.equal(cached.row.at,original.wyvern.at)
    assert.equal(cached.connected,false)
    assert.match(cached.status,/privat status ukjent/)
    const first=await save(phone,'wyvern',60)
    await phone.waitForFunction(at=>Date.now()>at,first.at)
    const last=await save(phone,'wyvern',57)
    await phone.evaluate(()=>{location.hash='pipeline/wyvern'})
    await phone.locator('.ap-measure').filter({hasText:'Lagret på enheten'}).locator(stamp(last)).waitFor()
    assert.deepEqual(read(git,'wyvern').reports,[original.wyvern])
    await phone.context().setOffline(false)
    await details(phone,'wyvern',last)
    assert.deepEqual(read(git,'wyvern').reports,[original.wyvern,first,last])
    console.log('PASS both offline saves on reconnection')
    // Old links still identify distinct files. No archive may replace Adult A1.
    const {archived}=await import('../docs/development-center/pipeline/history.mjs')
    const {forStage}=await import('../docs/development-center/pipeline/milestones.mjs')
    const active=forStage('serpent','adult')
    assert.equal(active.kind,'trial')
    assert.equal(active.revision,2)
    const hashes=new Set([active.file.sha256])
    for(const age of ['baby','young','adult']){
      for(const series of ['1','coilback'])hashes.add(archived('serpent',age,series).file.sha256)
      if(age!=='adult')assert.equal(forStage('serpent',age),undefined)
    }
    assert.equal(hashes.size,7)
    await serpent(phone)
    assert.equal(await phone.getByRole('link',{name:'Start mobiltest'}).count(),0)
    await phone.evaluate(()=>{location.hash='creator?test=serpent'})
    const pick=phone.getByRole('combobox',{name:'Bytt dragearkitektur'})
    assert.equal(await pick.inputValue(),'serpent')
    for(const id of ['wyvern','classic','serpent']){
      await pick.selectOption(id)
      await phone.waitForURL('**/#creator?family='+id)
      await phone.locator('.classic-top select option[value="'+id+'"][selected]').waitFor({state:'attached'})
      assert.ok(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    }
    const water=await save(phone,'serpent',60)
    await serpent(phone,water)
    assert.deepEqual(read(git,'serpent'),{schema:1,family:'serpent',version:versions.serpent,reports:[water]})
    assert.equal(await phone.getByRole('link',{name:'Gjenta mobiltest'}).count(),0)
    console.log('PASS Adult A1 stays at 27, keeps both archives apart and syncs historical water measurements without inheritance')
    await phone.context().close()

    const remote=await open()
    await details(remote,'classic',newer)
    await details(remote,'wyvern',last)
    await serpent(remote,water)
    assert.equal(await remote.evaluate(async()=>{
      const {proof}=await import('./pipeline/classic-proof.mjs')
      return !!(await proof(undefined,'classic')||await proof(undefined,'wyvern')||await proof(undefined,'serpent'))
    }),false,'another device must not claim to have run a phone test')
    assert.equal(read(git,'classic').reports.length,2)
    assert.equal(read(git,'wyvern').reports.length,3)
    assert.deepEqual(read(git,'serpent').reports,[water])
    assert.equal(git.files().get('notes/claude.md'),concurrent)
    // Two tabs may commit different reports in the same millisecond.
    const pending=await remote.evaluate(async rows=>{
      const {proof,savedTests}=await import('./pipeline/classic-proof.mjs')
      for(const row of rows)await proof(row)
      return (await savedTests()).classic.map(r=>r.clips[0].frames).sort()
    },[sample('classic',59,now),sample('classic',60,now),sample('classic',58,now+1)])
    assert.deepEqual(pending,[580,590,600])
    assert.equal(forced,false)
    assert.deepEqual(errors,[])
    console.log('PASS new result on return, second device, per-clip metrics and 320/390 px layouts')
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

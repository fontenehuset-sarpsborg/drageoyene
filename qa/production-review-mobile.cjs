// All interactions are local to a new browser profile. Only the project's public
// sample is used. No token, live workspace, owner verdict or private file is needed.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
const {mkdir,readFile}=require('node:fs/promises')
const {server,quiet}=require('./portal-stage.cjs')

// Two test revisions of a public model, with one new movement in v2.
function example(bytes,revision){
  const end=20+bytes.readUInt32LE(12)
  const info=JSON.parse(bytes.subarray(20,end))
  info.asset.generator='Visual review test '+revision
  for(const clip of info.animations)clip.name=({Flight:'flap',Strike:'bite'})[clip.name]||clip.name.toLowerCase()
  if(revision===2)info.animations.push({...info.animations.find(c=>c.name==='bite'),name:'bite-heavy'})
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
    await go('arkiv');await p.waitForSelector('.formmap')
    const older=meta(a,1),latest=meta(b,2)
    latest.clips.push({name:'bite-heavy'})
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
    assert.equal(await p.evaluate(()=>localStorage.getItem('vindfarerne-save-1')),'untouched')
    assert.deepEqual(errors,[])
    console.log('PASS dashboard, archive, file identity, paired clips, private feedback, reload, approval isolation, frozen save')
  }catch(e){
    if(p){console.error((await p.locator('main').innerText()).slice(0,900));await p.screenshot({path:'qa-results/review-failure.png',fullPage:true})}
    throw e
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

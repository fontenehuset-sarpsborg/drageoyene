// Run with node qa/world-breeding-mobile.cjs. QA_BROWSER=webkit switches engines.
// QA_FULL_BROOD=1 hatches all 46 species offline. QA_LIVE=1 checks WebGL.
// The nursery starts empty. After setup all progression comes from touch input.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const {chromium,webkit}=require('playwright')
const {host}=require('./world-collection-mobile.cjs')
const key='vindfarerne-save-1'
const devices=[[320,568],[568,320],[667,375],[844,390],[1024,768],[390,844]]
const full=process.env.QA_FULL_BROOD==='1',live=process.env.QA_LIVE==='1'

async function breeding(browser){
  const {newSave}=await import('../docs/game.mjs')
  const {readStarfall}=await import('../docs/starfall.mjs')
  const {ids,book}=await import('../docs/species.mjs')
  const {newNest,guide}=await import('../docs/pairings.mjs')
  const {careSteps,lessonPath}=await import('../docs/nursery.mjs')
  const founders=newNest().roster
  const engine=browser.browserType().name()
  const label='nursery-'+engine+(live?'-live':'')+(full?'-all':'')
  const dir=process.env.QA_DIR||'qa-results'
  await fs.mkdir(dir,{recursive:true})
  const server=await host()
  const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,
    isMobile:true,deviceScaleFactor:1,reducedMotion:live?'no-preference':'reduce'})
  await context.route(/^https?:/,r=>r.request().url().startsWith(server.url)?r.continue():r.abort())
  if(!live)await context.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      return /webgl/i.test(type)?null:get.call(this,type,...args)
    }
  })
  // Only the full run ages the current brood. The parent and same-origin
  // frame see the same accumulated offset, including on the final reload.
  if(full)await context.addInitScript(()=>{
    const now=Date.now
    Date.now=()=>now()+Number(sessionStorage.getItem('qaNurseryDays'))*86400000
  })
  const page=await context.newPage(),errors=[]
  page.setDefaultTimeout(15000)
  page.on('pageerror',e=>errors.push(e.message))
  const shot=id=>page.screenshot({path:path.join(dir,label+'-'+id+'.png'),scale:'css'})
  const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const nest=async()=>(await save()).starfall.nursery
  const waitEgg=stage=>page.waitForFunction(([k,s])=>
    JSON.parse(localStorage.getItem(k)).starfall.nursery?.egg?.stage===s,[key,stage])
  let frame
  const tap=selector=>frame.locator(selector).tap()
  async function ready(){
    frame=await (await page.waitForSelector('#worldFrame')).contentFrame()
    await frame.waitForSelector('body[data-ready=true][data-mode='+(live?'live':'sprites')+']')
    assert.equal(await frame.locator('body').getAttribute('data-low'),String(!live))
  }
  async function inspect(name,width,height){
    if(width){
      await page.setViewportSize({width,height})
      await frame.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    }
    const issues=await frame.locator('#panel[open]').evaluate(async box=>{
      await document.fonts.ready
      await Promise.all([...box.querySelectorAll('img')].map(el=>el.decode()))
      await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
      const list=[],doc=document.documentElement
      if(doc.scrollWidth>innerWidth+1||doc.scrollHeight>innerHeight+1)list.push('page overflow')
      if(box.scrollWidth>box.clientWidth+1)list.push('horizontal panel overflow')
      const area=box.getBoundingClientRect()
      if(area.left< -1||area.right>innerWidth+1||area.top< -1||area.bottom>innerHeight+1)list.push('panel off screen')
      for(const b of box.querySelectorAll('button,input,a[href],select,summary')){
        const r=b.getBoundingClientRect()
        if(!r.width||!r.height||getComputedStyle(b).visibility==='hidden')continue
        const name=b.getAttribute('aria-label')||b.getAttribute('aria-labelledby')||b.textContent.trim()
        const label=b.id||name
        if(!name)list.push('unnamed '+b.id)
        if(Math.min(r.width,r.height)<43.9)list.push(label+' under 44px')
        if(r.left<area.left-1||r.right>area.right+1)list.push(label+' clipped')
        if(b.id==='close'&&!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))list.push('close covered')
      }
      return list
    })
    await shot(name)
    assert.deepEqual(issues,[],name+' layout')
  }
  async function layouts(name){
    for(const [w,h] of devices)await inspect(name+'-'+w,w,h)
  }
  async function openGoals(){
    await tap('#goals')
    await frame.waitForSelector('[data-goal=solstice]')
    if(!full)await inspect('goals')
    await tap('[data-goal=solstice]')
    await frame.waitForSelector('#autoPair')
    await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).starfall.nursery?.goal==='solstice',key)
  }
  async function families(roster){
    await tap('#families')
    assert.equal(await frame.locator('.kinList [data-kin]').count(),roster.length)
    await inspect('family-'+roster.length)
    let d=full?roster.find(d=>d.species==='solstice'):roster.at(-1)
    await tap('[data-kin="'+d.id+'"]')
    assert.equal(d.generation,full?9:1)
    while(d.generation>0){
      for(const id of d.parents)assert.equal(await frame.locator('[data-kin="'+id+'"]').count(),1,'family link to '+id)
      const [parent]=d.parents.map(id=>roster[id-1]).sort((a,b)=>b.generation-a.generation)
      assert.equal(parent.generation,d.generation-1)
      await tap('[data-kin="'+parent.id+'"]')
      d=parent
    }
    assert.ok((await frame.innerText('#panel')).includes(book[d.species].name))
    await tap('#nestHome')
    await frame.waitForSelector(full?'.kinList':'#pairA')
  }
  async function companion(){
    await tap('#close')
    await frame.waitForSelector('#companion')
    await frame.waitForFunction(()=>document.querySelector('#companion').style.transform!=='')
    await shot('island')
    await tap('#companion')
    assert.ok((await frame.innerText('#panel')).includes(book.ashdrift.name))
    await tap('#inWild')
    assert.match(await frame.innerText('[data-breed=ashdrift]'),/Visit in nursery/)
    await tap('[data-breed=ashdrift]')
    await tap('#nextEgg')
  }
  async function lay(roster,goal){
    const next=guide({version:2,roster},goal)
    assert.ok(next,'expected a new pairing')
    await tap('#autoPair')
    await tap('#layEgg')
    await waitEgg(0)
    const log=await nest()
    assert.deepEqual(log.roster,roster,'laying an egg did not yet add a hatchling')
    assert.equal(log.egg.species,next.species,'the suggested pair advances the chosen branch')
    assert.deepEqual([...log.egg.parents].sort((a,b)=>a-b),[...next.parents].sort((a,b)=>a-b))
    await frame.waitForSelector('#tendEgg')
    assert.equal(await frame.locator('.nurseryEgg').count(),1)
    assert.deepEqual(await frame.locator('[data-care]').evaluateAll(els=>els.map(b=>b.dataset.care).sort()),
      ['mist','shine','sing','warm'])
    return log.egg
  }
  async function lessons(species){
    assert.equal(species,'ashdrift')
    for(const round of [0,1]){
      await tap('#lesson')
      await frame.waitForSelector('[data-flight]')
      await inspect('lesson-'+round,320,568)
      const steps=lessonPath(species,round)
      assert.equal(steps.length,round?5:3)
      const wrong=['day','dusk','night','rain'].find(sky=>sky!==steps[0])
      await tap('.flHide')
      assert.match(await frame.innerText('.flTip'),/Recall/)
      await tap('[data-flight='+wrong+']')
      assert.match(await frame.innerText('.flTip'),/Try again.*Gate 1/i)
      assert.equal((await nest()).roster.at(-1).lessons,round?1:0)
      await tap('.flHide')
      await inspect('flight-wide-'+round,568,320)
      for(const [i,sky] of steps.entries()){
        assert.equal(await frame.locator('.flPassed').count(),i)
        await tap('[data-flight='+sky+']')
      }
      await page.waitForFunction(([k,bits])=>JSON.parse(localStorage.getItem(k)).starfall.nursery.roster.at(-1).lessons===bits,
        [key,round===0?1:3])
      await frame.waitForSelector('#nextEgg')
      await inspect('boost-'+round,390,844)
      if(!round)assert.match(await frame.innerText('#panel'),/Young/i)
    }
  }
  async function hatch(egg,roster){
    const {species,parents}=egg
    const steps=careSteps(species)
    assert.equal(steps.length,3)
    const tools=['warm','mist','sing','shine']
    if(!full){
      await layouts('egg')
      const wrong=tools.find(k=>k!==steps[0])
      const before=await frame.innerText('#careHint')
      await tap('[data-care='+wrong+']')
      await frame.waitForFunction(old=>document.querySelector('#careHint')?.innerText!==old,before)
      assert.deepEqual((await nest()).egg,egg,'incorrect care advanced or reset the egg')
      await tap('#careTip')
      assert.match((await frame.innerText('#careHint')).toLowerCase(),new RegExp('try '+steps[0]))
      await inspect('hint')
    }
    for(const [index,tool] of steps.entries()){
      assert.ok(tools.includes(tool))
      await tap('[data-care='+tool+']')
      await waitEgg(index+1)
      if(!full&&index===0){
        const midway=await nest()
        await page.goto(server.url+'#world')
        await page.reload()
        await ready()
        await tap('#dragons')
        await tap('#nursery')
        await frame.waitForSelector('#tendEgg')
        assert.deepEqual(await nest(),midway,'offline reload lost the egg')
        await inspect('resume',320,568)
      }
    }
    await frame.waitForSelector('#hatch')
    if(!full)await inspect('ready',568,320)
    await tap('#hatch')
    await frame.waitForSelector('#nextEgg')
    await page.waitForFunction(([k,n])=>JSON.parse(localStorage.getItem(k)).starfall.nursery.roster.length===n,
      [key,roster.length+1])
    const log=await nest()
    assert.ok(!log.egg,'the egg was consumed')
    assert.equal(log.featured,species)
    assert.ok(!roster.some(d=>d.species===species),'duplicate hatch '+species)
    const generation=1+Math.max(...parents.map(id=>roster[id-1].generation))
    const {born}=log.roster.at(-1)
    assert.ok(Number.isSafeInteger(born)&&born>0,'missing hatch time')
    assert.deepEqual(log.roster,[...roster,{id:roster.length+1,species,parents,generation,born,lessons:0}])
    assert.ok((await frame.innerText('#panel')).includes(book[species].name),'reveal '+species)
    if(live)await frame.waitForSelector('#panel .babyReady canvas')
    else assert.equal(await frame.locator('#panel .babyReady').count(),0)
    if(!full){
      await layouts('reveal')
      await lessons(species)
    }
    else if(['ashdrift','cinderwing','umbra','solstice'].includes(species))await inspect(species)
    if(full)await page.evaluate(()=>sessionStorage.setItem('qaNurseryDays',
      String(Number(sessionStorage.getItem('qaNurseryDays'))+22)))
    await tap('#nextEgg')
    return full?log.roster:[...roster,{...log.roster.at(-1),lessons:3}]
  }
  try{
    const other={[key+':sibling']:JSON.stringify({...newSave(),coins:741}),
      'windfarers-bloodline-v2':JSON.stringify(newNest()),'windfarers-arena-v1':'{"low":true}'}
    const initial={...newSave(),name:'Keeper',muted:true,coins:413,
      starfall:readStarfall({book:{ember:2,voltclaw:2},traces:{sunburst:1},cover:'ember',seek:'sunburst',sky:'day'}),
      skyLeague:{records:{c1m1:{bits:7,best:12,actors:11}}}}
    const seed={...other,[key]:JSON.stringify(initial)}
    if(live)seed['windfarers-starfall-settings']=JSON.stringify({graphics:'live',low:false})
    await page.goto(server.url+'seed')
    await page.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)},seed)
    await page.goto(server.url+'#nursery')
    await ready()
    await frame.waitForSelector('#pairA')
    await frame.waitForSelector('#pairB')
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/sw.js'))
    await frame.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/world/sw.js'))
    const baseline=await save()
    // WebKit blocks worker navigation under protocol offline emulation.
    // Both engines lose the origin. Chromium also loses all network access.
    server.disconnect()
    if(engine==='chromium')await context.setOffline(true)
    let roster=founders
    if(full){
      await openGoals()
      assert.equal(ids.length-new Set(founders.map(d=>d.species)).size,46)
      for(let i=0;i<46;i++){
        const target=roster.some(d=>d.species==='solstice')?undefined:'solstice'
        const egg=await lay(roster,target)
        roster=await hatch(egg,roster)
        console.log(engine,i+1,egg.species)
      }
      assert.deepEqual([...new Set(roster.map(d=>d.species))].sort(),[...ids].sort())
      await inspect('complete')
    }else{
      await layouts('start')
      await tap('#pairA')
      await tap('[data-parent="4"]')
      await tap('#pairB')
      await tap('[data-parent="5"]')
      assert.equal(await frame.locator('#layEgg').count(),0,'pair with no recipe')
      await inspect('invalid')
      await tap('#pairA')
      await tap('[data-parent="1"]')
      await tap('#pairB')
      await tap('[data-parent="3"]')
      assert.ok(await frame.locator('#layEgg').isEnabled())
      await inspect('manual')
      const egg=await lay(roster)
      roster=await hatch(egg,roster)
      await companion()
      await families(roster)
      await openGoals()
      await inspect('solstice')
      await lay(roster,'solstice')
      await tap('.nestHelp summary')
      await tap('#releaseEgg')
      await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).starfall.nursery.egg===null,key)
      assert.equal((await nest()).goal,'solstice')
    }
    const final=await nest()
    await page.goto(server.url+'#world')
    await page.reload()
    await ready()
    await tap('#dragons')
    await tap('#nursery')
    await frame.waitForSelector('#families')
    await inspect('offline')
    assert.deepEqual(await nest(),final)
    assert.deepEqual(final.roster,roster)
    if(full)await families(roster)
    const omitNest=({starfall:{nursery,...rest},...campaign})=>({...campaign,starfall:rest})
    assert.deepEqual(omitNest(await save()),omitNest(baseline),'campaign or collection changed')
    for(const [k,v] of Object.entries(other))assert.equal(await page.evaluate(k=>localStorage.getItem(k),k),v)
    assert.deepEqual(errors,[])
    console.log('PASS',label,full?'46 offline hatches, 50 species, 22 simulated days per hatch':'six layouts, pairing, care, resume, hatch, two flight lessons','family, goals, island entry and separate saves')
  }catch(error){
    await shot('failure').catch(()=>{})
    console.error(label,errors,await frame?.locator('#panel').innerText({timeout:800}).catch(()=>''))
    throw error
  }finally{await context.close();server.close()}
}
async function main(){
  const browser=process.env.QA_BROWSER==='webkit'
    ?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined})
    :await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await breeding(browser)}finally{await browser.close()}
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})

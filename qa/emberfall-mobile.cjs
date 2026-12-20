// node qa/emberfall-mobile.cjs tests a 50-species nursery, the passage between
// the first two maps and both glass options. QA_FULL_EMBERFALL=1 plays all
// 30 Emberfall sites using only the original trio. QA_BROWSER=webkit and
// QA_LIVE=1 select the alternate engine and live 3D, respectively.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const {chromium,webkit}=require('playwright')
const {host}=require('./world-collection-mobile.cjs')
// Request the shared verifier's double-speed setting and touchscreen taps.
// It checks every displayed dragon's HP and focus against a separate replay.
process.env.QA_FULL_ADVENTURE='1'
const {island,layout,battle}=require('./adventure-mobile.cjs')
const key='vindfarerne-save-1'
const full=process.env.QA_FULL_EMBERFALL==='1',live=process.env.QA_LIVE==='1'
const dir=process.env.QA_DIR||'qa-results'
const devices=[[320,568],[568,320],[667,375],[844,390],[1024,768],[390,844]]
const routes=[
  'e1 e2 e3 e4 e5 d1 d2 d3 v1',
  'e6 e7 e8 e9 e10 d4 d5 d6 d7 v2 v3',
  'e11 e12 e13 e14 e15 d8 d9 d10 v4 v5'
].map(row=>row.split(' '))

async function replay(s,id,roster){
  const {buildFight,apply}=await import('../src/adventure/progress.mjs')
  const {solution}=await import('../src/adventure/story.mjs')
  const {preview}=await import('../src/adventure/combat.mjs')
  const {choose}=await import('./adventure-bot.mjs')
  const cmd={action:'attempt',id}
  let fight=buildFight(s,id)
  if(fight){
    cmd.moves=[]
    while(fight.winner===null){
      const move=choose(fight)
      cmd.moves.push(move)
      fight=preview(fight,move).state
    }
  }else cmd.answers=solution(id)
  const next=apply(s,cmd,roster)
  assert.notEqual(next,s,id+' replay rejected')
  return next
}

// A real Classic route, serialised in the old save format. The contents of
// the nursery determine eligibility even in the 50-species case.
async function emeraldSave(complete){
  const {main,rosterOf,readAdventure}=await import('../src/adventure/progress.mjs')
  const player=await island(complete),roster=rosterOf(player.starfall)
  assert.equal(roster.length,complete?50:4)
  let state=readAdventure(null,roster)
  for(const id of main){
    state=await replay(state,id,roster)
    assert.ok(state.records[id].wins,'Wilds clear '+id)
  }
  const {party,mode,records,xp}=state
  assert.equal(mode,'classic')
  assert.equal(Object.keys(records).length,15)
  assert.ok(party.every(id=>xp[id]>0))
  return {...player,adventure:{party,mode,records,xp}}
}

async function expedition(browser){
  const {readAdventure,buildFight,rosterOf,level,canTravel,hasWing}=await import('../src/adventure/progress.mjs')
  const {solution}=await import('../src/adventure/story.mjs')
  const initial=await emeraldSave(!full),roster=rosterOf(initial.starfall)
  const legacy=initial.adventure
  const other={
    [key+':other']:JSON.stringify({...await island(false),coins:401}),
    'windfarers-standalone-emberfall-v11-1':'{"glass":"sun","records":{}}',
    'windfarers-standalone-adventure-v11':'{}',
    'windfarers-arena-v1':'{"speed":2,"low":true}'
  }
  const engine=browser.browserType().name()
  const tag=['emberfall',engine,live?'live':'fallback',full?'all':'roster'].join('-')
  const server=await host()
  const context=await browser.newContext({isMobile:true,hasTouch:true,deviceScaleFactor:1,
    viewport:{width:390,height:844},reducedMotion:live?'no-preference':'reduce'})
  await context.route(/^https?:/,r=>r.request().url().startsWith(server.url)?r.continue():r.abort())
  if(!live)await context.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(kind,...args){
      return /webgl/i.test(kind)?null:get.call(this,kind,...args)
    }
  })
  const page=await context.newPage(),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(20000)
  let frame
  const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const state=async()=>readAdventure((await save()).adventure,roster)
  const tap=selector=>frame.locator(selector).tap()
  const shot=name=>page.screenshot({path:path.join(dir,tag+'-'+name+'.png'),scale:'css'})
  async function ready(){
    frame=await (await page.waitForSelector('#adventureFrame')).contentFrame()
    await frame.waitForSelector('body[data-ready=true] #regions')
  }
  async function reload(){
    const before=await save()
    await page.reload()
    await ready()
    assert.deepEqual(await save(),before,'offline reload changed stored state')
  }
  async function inspect(name){
    const issues=await frame.evaluate(layout)
    const overflow=await frame.evaluate(()=>Array.from(document.querySelectorAll(
      '.awPanel,.awScroll,.awTop,.awMission,.efGlass,.awModes,[data-region],[data-glass]'
    )).filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+1).map(el=>el.className||el.textContent))
    await shot(name)
    assert.deepEqual(issues,[],name+' layout')
    assert.deepEqual(overflow,[],name+' horizontal overflow')
  }
  async function rotate(name,check){
    for(const [width,height] of devices){
      await page.setViewportSize({width,height})
      await frame.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
      if(check)await check()
      await inspect(name+'-'+width)
    }
  }
  async function reachable(selector){
    const hit=await frame.locator(selector).evaluate(async el=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
      const b=el.getBoundingClientRect()
      return el.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2))
    })
    assert.ok(hit,'obscured button '+selector+' at '+page.viewportSize().width)
  }
  async function travel(chapter,first=false){
    const before=await state()
    await tap('#regions')
    if(first)await rotate('routes')
    for(let j=0;j<=3;j++){
      if(j===before.chapter)continue
      const item=frame.locator('[data-region="'+j+'"]')
      assert.equal(await item.isEnabled(),canTravel(before,j),'travel gate '+j)
    }
    await tap('[data-region="'+chapter+'"]')
    await frame.waitForSelector('#regions')
    await page.waitForFunction(([k,c])=>JSON.parse(localStorage.getItem(k)).adventure.chapter===c,[key,chapter])
    assert.deepEqual(await state(),{...before,chapter},'crossing changed progress')
  }
  async function setGlass(glass){
    if((await state()).glass!==glass)await tap('[data-glass="'+glass+'"]')
    await page.waitForFunction(([k,g])=>JSON.parse(localStorage.getItem(k)).adventure.glass===g,[key,glass])
    assert.equal(await frame.locator('[data-glass="'+glass+'"]').getAttribute('aria-pressed'),'true')
  }
  async function chooseTeam(){
    await tap('#party')
    const offered=await frame.locator('[data-dragon]').evaluateAll(nodes=>nodes.map(b=>b.dataset.dragon))
    assert.deepEqual(offered.sort(),[...roster].sort(),'unverified species in party')
    if(!full){
      await tap('[data-slot="0"]')
      await tap('[data-dragon=solstice]')
      await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).adventure.party[0]==='solstice',key)
      await inspect('nursery')
    }
    await tap('#backMap')
  }
  async function open(id){
    if(['e1','e6','e11'].includes(id)){
      const node='[data-node="'+id+'"]'
      await rotate('map-'+id,()=>reachable(node))
      await tap('#questLog')
      const missions=await frame.locator('[data-mission]').evaluateAll(nodes=>nodes.map(n=>n.dataset.mission))
      assert.deepEqual(missions.sort(),[...routes[(await state()).chapter-1]].sort(),'local ledger')
      await inspect('ledger-'+id)
      await tap('#backMap')
      await tap(node)
    }else{
      await tap('#questLog')
      await tap('[data-mission="'+id+'"]')
      if(id[0]==='v'){
        const marker='[data-secret="'+id+'"]'
        await rotate('glint-'+id,()=>reachable(marker))
        await tap(marker)
      }
    }
    await frame.waitForSelector('#beginQuest')
  }
  async function testBeads(){
    await setGlass('sun')
    const before=await state()
    await tap('#beginQuest')
    await frame.waitForSelector('.abBattle[data-phase=ready]')
    assert.deepEqual(await frame.locator('[data-unit^="0-"]').evaluateAll(nodes=>nodes.map(n=>+n.dataset.focus)),[2,1,1])
    assert.equal(await frame.locator('[data-unit^="0-"][aria-label*="Ward"]').count(),0)
    await inspect('sun')
    await tap('[data-ab=pause]')
    await tap('[data-ab=leave]')
    await frame.waitForSelector('#beginQuest')
    assert.deepEqual(await state(),before,'retreat changed results')
    await setGlass('tide')
    await rotate('beads',async()=>{await setGlass('sun');await setGlass('tide')})
    await reload()
    await open('e2')
    assert.equal(await frame.locator('[data-glass=tide]').getAttribute('aria-pressed'),'true')
  }
  async function play(id){
    await open(id)
    if(id==='e2')await testBeads()
    for(let attempt=0;attempt<6;attempt++){
      const before=await state()
      const start=buildFight(before,id),expected=await replay(before,id,roster)
      if(start)assert.equal(await frame.locator('[data-glass=tide]').getAttribute('aria-pressed'),'true')
      await tap('#beginQuest')
      if(start){
        await frame.waitForSelector('.abBattle[data-phase=ready]')
        assert.equal(await frame.locator('[data-unit^="0-"][aria-label*="Ward"]').count(),3,'tide shield on trio')
        if(id==='e2'){
          const render=await frame.locator('.abBattle').getAttribute('data-render')
          console.log(tag,'renderer',render)
          await tap('[data-ab=pause]')
          assert.equal((await frame.innerText('[role=dialog]')).split('Block 20% of the next hit.').length-1,3)
          await tap('[data-ab=resume]')
          await rotate('battle')
        }else if(start.boss||id==='v5')await inspect('battle-'+id)
        const won=await battle(frame,id,start,rotate,inspect)
        assert.equal(won,!!expected.records[id].wins,'unexpected battle outcome '+id)
      }else{
        await frame.waitForSelector('.advPuzzle[data-puzzle-id="'+id+'"]')
        if(['e1','e6'].includes(id))await rotate('puzzle-'+id)
        const path=solution(id)
        assert.ok(path.length>0,id+' missing puzzle solution')
        for(const n of path)await tap('[data-piece="'+n+'"]')
        await tap('[data-puzzle=finish]')
      }
      await frame.waitForSelector('#backMap')
      await page.waitForFunction(([k,id])=>JSON.parse(localStorage.getItem(k)).adventure.records[id],[key,id])
      assert.deepEqual(await state(),expected,id+' saved replay')
      const entry=expected.records[id]
      console.log(tag,id,'stars',entry.stars,'turns',entry.turns,'attempt',attempt+1)
      if(entry.wins){
        if(['e1','e5','e10','e15','v5'].includes(id))await inspect('result-'+id)
        await tap('#backMap')
        return
      }
      await tap('#nextQuest')
      await frame.waitForSelector('#beginQuest')
    }
    assert.fail('Could not clear '+id)
  }
  try{
    await page.goto(server.url+'seed')
    await page.evaluate(entries=>{for(const [k,v] of Object.entries(entries))localStorage.setItem(k,v)},
      {...other,[key]:JSON.stringify(initial)})
    await page.goto(server.url+'#adventure')
    await ready()
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/sw.js'))
    await frame.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/adventure/sw.js'))
    // WebKit blocks the offline switch before service workers. In both
    // engines the backing HTTP server returns 503 for every further request.
    server.disconnect()
    if(engine==='chromium')await context.setOffline(true)
    const campaign=({adventure,...rest})=>rest
    const baseline=campaign(await save())
    assert.deepEqual((await state()).records,legacy.records)
    assert.deepEqual((await state()).xp,legacy.xp)
    for(const chapter of full?[1,2,3]:[1]){
      await travel(chapter,chapter===1)
      if(chapter===1)await chooseTeam()
      for(const id of full?routes[chapter-1]:['e1','e2','e3'])await play(id)
      await reload()
      await inspect('complete-'+chapter)
    }
    const end=await state()
    const completed=full?routes.flat():['e1','e2','e3']
    assert.deepEqual(Object.keys(end.records).sort(),Object.keys(legacy.records).concat(completed).sort())
    for(const [id,r] of Object.entries(legacy.records))assert.deepEqual(end.records[id],r,'Wilds '+id)
    for(const id of completed)assert.ok(end.records[id].wins>0)
    assert.equal(end.glass,'tide')
    if(full){
      assert.deepEqual(end.party,legacy.party)
      for(const id of end.party){
        assert.equal(level(end,id),10)
        assert.ok(hasWing(end,id),id+' wing missing')
      }
      await tap('#party')
      assert.equal(await frame.locator('[data-slot] .glassWing').count(),3)
      assert.equal(await frame.locator('[data-dragon] .glassWing').count(),3)
      await rotate('wings')
      await tap('#backMap')
    }else{
      assert.equal(end.party[0],'solstice')
      assert.ok(end.xp.solstice>0)
      assert.equal(end.xp.ember,legacy.xp.ember)
    }
    await travel(0)
    await reload()
    await tap('#questLog')
    await tap('[data-mission=m2]')
    assert.equal(await frame.locator('[data-glass]').count(),0,'glass must stay in Emberfall')
    await tap('#beginQuest')
    await frame.waitForSelector('.abBattle[data-phase=ready]')
    assert.equal(await frame.locator('[data-unit^="0-"][aria-label*="Ward"]').count(),0)
    await tap('[data-ab=pause]')
    await tap('[data-ab=leave]')
    await tap('#backMap')
    await travel(end.chapter)
    await reload()
    assert.deepEqual(await state(),end,'region round trip')
    assert.deepEqual(campaign(await save()),baseline,'campaign contamination')
    for(const [k,v] of Object.entries(other))assert.equal(await page.evaluate(k=>localStorage.getItem(k),k),v)
    assert.deepEqual(errors,[])
    console.log('PASS',tag,completed.length,'sites',completed.reduce((sum,id)=>sum+end.records[id].stars,0),
      'stars, six layouts, glass, legacy route, cross-region XP and offline reload')
  }catch(error){
    await shot('failure').catch(()=>{})
    console.error(tag,errors,(await frame?.locator('body').innerText({timeout:1000}).catch(()=>''))?.slice(-650))
    throw error
  }finally{await context.close();server.close()}
}
async function main(){
  await fs.mkdir(dir,{recursive:true})
  const browser=process.env.QA_BROWSER==='webkit'
    ?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined})
    :await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await expedition(browser)}finally{await browser.close()}
}
module.exports={emeraldSave,expedition,replay}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
